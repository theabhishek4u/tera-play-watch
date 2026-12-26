import { useState, useRef, useEffect } from "react";
import Hls from "hls.js";
import { Play, Download, Link, Loader2, AlertCircle, FileVideo, MonitorPlay, RotateCw, ExternalLink, X, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { isTeraBoxUrl } from "@/lib/terabox";
import { saveFromUrl, formatBytes, IN_PAGE_DOWNLOAD_LIMIT } from "@/lib/download";

interface TeraBoxFile {
  name: string;
  size: string;
  sizeBytes: number;
  thumbnail: string;
  isVideo: boolean;
  dlink: string;
  streamUrl?: string;
  fsId: string;
}

interface VideoData {
  title: string;
  files: TeraBoxFile[];
  surl?: string;
  shareUrl?: string;
}

const PlayerSection = () => {
  const [url, setUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const [videoData, setVideoData] = useState<VideoData | null>(null);
  const [error, setError] = useState("");
  const [activeVideo, setActiveVideo] = useState<TeraBoxFile | null>(null);
  const [playing, setPlaying] = useState(false);
  const [videoError, setVideoError] = useState("");
  const videoRef = useRef<HTMLVideoElement>(null);
  const requestIdRef = useRef(0);
  const inFlightRef = useRef(false);
  const [retryKey, setRetryKey] = useState(0);
  const [download, setDownload] = useState<{ fsId: string; name: string; received: number; total: number } | null>(null);
  const [downloadNote, setDownloadNote] = useState<{ kind: "done" | "error" | "started"; text: string; file?: TeraBoxFile } | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => () => abortRef.current?.abort(), []);

  const teraboxHref = videoData?.shareUrl || (isTeraBoxUrl(url) ? url.trim() : "");

  const handleFetch = async () => {
    if (!url.trim() || inFlightRef.current) return;

    if (!isTeraBoxUrl(url)) {
      setError("Please enter a valid TeraBox URL.");
      return;
    }
    const requestId = ++requestIdRef.current;
    inFlightRef.current = true;

    setLoading(true);
    setError("");
    setVideoData(null);
    setActiveVideo(null);
    setPlaying(false);
    setVideoError("");
    abortRef.current?.abort();
    setDownloadNote(null);

    try {
      const { data, error: fnError } = await supabase.functions.invoke("terabox-fetch", {
        body: { url: url.trim() },
      });
      if (requestId !== requestIdRef.current) return;

      if (fnError) {
        setError("We couldn't read this TeraBox link. Make sure it is public and try again.");
        return;
      }

      if (!data?.success) {
        setError(data?.error || "Could not fetch video from TeraBox. Please try another public TeraBox link.");
        return;
      }

      setVideoData(data.data);
      if (data.data.files?.length > 0) {
        const firstPlayableVideo = data.data.files.find((file: TeraBoxFile) => file.isVideo && (file.streamUrl || file.dlink)) || data.data.files[0];
        setActiveVideo(firstPlayableVideo);
        setPlaying(Boolean(firstPlayableVideo?.streamUrl || firstPlayableVideo?.dlink));
      }
    } catch {
      if (requestId === requestIdRef.current) setError("We couldn't reach the player service. Check your connection and try again.");
    } finally {
      if (requestId === requestIdRef.current) {
        inFlightRef.current = false;
        setLoading(false);
      }
    }
  };

  const getProxyUrl = (file: TeraBoxFile) => {
    if (!file.dlink) return "";
    const projectId = import.meta.env.VITE_SUPABASE_PROJECT_ID;
    return `https://${projectId}.supabase.co/functions/v1/terabox-proxy?dlink=${encodeURIComponent(file.dlink)}`;
  };

  const getStreamProxyUrl = (file: TeraBoxFile) => {
    if (!file.streamUrl) return "";
    const projectId = import.meta.env.VITE_SUPABASE_PROJECT_ID;
    return `https://${projectId}.supabase.co/functions/v1/terabox-proxy?mode=m3u8&dlink=${encodeURIComponent(file.streamUrl)}`;
  };

  // Attach HLS stream (preferred) or direct file to the <video> element.
  useEffect(() => {
    const video = videoRef.current;
    if (!playing || !activeVideo || !video) return;
    const hlsSrc = getStreamProxyUrl(activeVideo);
    if (!hlsSrc) {
      video.src = getProxyUrl(activeVideo);
      return () => { video.removeAttribute("src"); video.load(); };
    }
    if (Hls.isSupported()) {
      const hls = new Hls();
      hls.loadSource(hlsSrc);
      hls.attachMedia(video);
      hls.on(Hls.Events.MANIFEST_PARSED, () => { video.play().catch(() => {}); });
      hls.on(Hls.Events.ERROR, (_e, data) => {
        if (data.fatal) setVideoError("TeraBox did not send this video stream. Try again in a moment or open it on TeraBox.");
      });
      return () => hls.destroy();
    }
    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = hlsSrc;
      return () => { video.removeAttribute("src"); video.load(); };
    }
    setVideoError("Your browser cannot play this stream. Open it on TeraBox instead.");
  }, [playing, activeVideo, retryKey]);

  const handlePlay = () => {
    if (!activeVideo) return;
    setVideoError("");
    setPlaying(true);
  };

  const handleDownload = async (file: TeraBoxFile) => {
    if (download) return;
    const projectId = import.meta.env.VITE_SUPABASE_PROJECT_ID;
    const direct = getProxyUrl(file);
    const proxyUrl = direct || (file.streamUrl
      ? `https://${projectId}.supabase.co/functions/v1/terabox-proxy?mode=download&name=${encodeURIComponent(file.name)}&dlink=${encodeURIComponent(file.streamUrl)}`
      : "");
    const href = proxyUrl || videoData?.shareUrl || url.trim();
    if (!href) return;
    setDownloadNote(null);
    // No file to fetch here, or one too large to hold in the page: let the browser take over.
    if (!proxyUrl || file.sizeBytes > IN_PAGE_DOWNLOAD_LIMIT) {
      const a = document.createElement("a");
      a.href = href;
      if (proxyUrl) a.download = file.name;
      if (!proxyUrl) a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.click();
      if (proxyUrl) setDownloadNote({ kind: "started", text: "Download started. Check your browser's downloads." });
      return;
    }
    // The stream is saved as an MPEG-TS file, so name it that way.
    const saveName = direct ? file.name : file.name.replace(/\.[^.]+$/, "") + ".ts";
    const controller = new AbortController();
    abortRef.current = controller;
    setDownload({ fsId: file.fsId, name: file.name, received: 0, total: 0 });
    try {
      await saveFromUrl(proxyUrl, saveName, {
        signal: controller.signal,
        onProgress: (received, total) => setDownload((d) => d && { ...d, received, total }),
      });
      setDownloadNote({ kind: "done", text: `Saved ${saveName} to your downloads.` });
    } catch {
      if (!controller.signal.aborted) setDownloadNote({ kind: "error", text: "Download failed. TeraBox did not send the file.", file });
    } finally {
      setDownload(null);
    }
  };

  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        videoRef.current.requestFullscreen();
      }
    }
  };

  return (
    <section id="player" className="relative pb-14 md:pb-16">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        {/* URL Input */}
        <div className="mx-auto max-w-3xl">
          <div className="relative flex items-center gap-1 rounded-md border border-input bg-card p-1.5 transition-colors focus-within:border-ring">
            <Link className="ml-4 h-5 w-5 shrink-0 text-muted-foreground" />
            <input
              type="url"
              placeholder="https://terabox.com/s/your-video-link"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleFetch()}
              aria-label="TeraBox video URL"
              className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none"
            />
            <Button
              onClick={handleFetch}
              disabled={loading || !url.trim()}
              className="h-11 shrink-0 px-4 sm:px-6"
            >
              {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <Play className="h-4 w-4" />}
              {loading ? "Fetching..." : "Watch video"}
            </Button>
          </div>

          {error && (
            <div role="alert" className="mt-4 flex items-start gap-2 rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm text-destructive">
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
              <div className="min-w-0 flex-1">
                <p>{error}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  <Button variant="outline" size="sm" onClick={handleFetch}><RotateCw />Try again</Button>
                  {teraboxHref && <Button asChild variant="ghost" size="sm"><a href={teraboxHref} target="_blank" rel="noopener noreferrer"><ExternalLink />Open on TeraBox</a></Button>}
                </div>
              </div>
            </div>
          )}
        </div>

        {!videoData && !loading && !error && (
          <div className="mx-auto mt-6 max-w-3xl overflow-hidden rounded-md border border-border bg-card">
            <div className="flex h-40 flex-col items-center justify-center gap-3 bg-grid md:h-48">
              <MonitorPlay className="h-9 w-9 text-muted-foreground" strokeWidth={1} />
              <span className="text-sm text-muted-foreground">No video selected</span>
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-border px-4 py-3 text-xs text-muted-foreground"><span className="flex items-center gap-2"><Play className="h-3 w-3" />TeraBox web player</span><span className="font-mono">READY</span></div>
          </div>
        )}
        {loading && <div role="status" className="mx-auto mt-6 flex h-48 max-w-3xl items-center justify-center gap-3 rounded-md border border-border bg-card text-sm text-muted-foreground"><Loader2 className="h-5 w-5 animate-spin" />Loading video details…</div>}
        {/* Video Result */}
        {videoData && activeVideo && (
          <div className="mx-auto mt-10 max-w-3xl animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="overflow-hidden rounded-md border border-border bg-card">
              {/* Video Player / Thumbnail */}
              <div className="relative aspect-video bg-media">
                {playing ? (
                  <>
                    <video
                      ref={videoRef}
                      className="h-full w-full"
                      controls
                      autoPlay
                      playsInline
                      poster={activeVideo.thumbnail || undefined}
                      onError={() => { if (!activeVideo.streamUrl) setVideoError("TeraBox did not send this video. Try again in a moment or open it on TeraBox."); }}
                    />
                    {videoError && (
                      <div className="absolute inset-0 flex items-center justify-center bg-media/80">
                        <div className="text-center px-6">
                          <AlertCircle className="mx-auto h-10 w-10 text-destructive mb-3" />
                          <p className="text-sm text-media-foreground">{videoError}</p>
                          <div className="mt-4 flex flex-wrap justify-center gap-2">
                            <Button onClick={() => { setVideoError(""); setRetryKey((k) => k + 1); }}><RotateCw />Try again</Button>
                            <Button variant="secondary" onClick={() => handleDownload(activeVideo)}><Download />Download instead</Button>
                            {teraboxHref && <Button asChild variant="secondary"><a href={teraboxHref} target="_blank" rel="noopener noreferrer"><ExternalLink />Open on TeraBox</a></Button>}
                          </div>
                        </div>
                      </div>
                    )}
                  </>
                ) : (
                  <button type="button" aria-label={`Play ${activeVideo.name}`} className="relative block h-full w-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset" onClick={handlePlay}>
                    {activeVideo.thumbnail ? (
                      <img src={activeVideo.thumbnail} alt="" className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center bg-muted/50">
                        <FileVideo className="h-16 w-16 text-muted-foreground/40" />
                      </div>
                    )}
                    <div className="absolute inset-0 flex items-center justify-center bg-media/30 transition-colors hover:bg-media/20">
                      <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary transition-colors hover:bg-primary/90">
                        <Play className="ml-1 h-8 w-8 fill-primary-foreground text-primary-foreground" />
                      </div>
                    </div>
                  </button>
                )}
              </div>

              {/* Info Bar */}
              <div className="border-t border-border p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <h3 className="truncate font-display font-semibold text-foreground">{activeVideo.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">Size: {activeVideo.size}</p>
                  </div>
                  <div className="flex shrink-0 flex-wrap gap-3">
                    <Button onClick={() => handleDownload(activeVideo)} disabled={!!download}>
                      {download ? <Loader2 className="animate-spin" /> : <Download />}
                      {download ? "Downloading…" : activeVideo.dlink || activeVideo.streamUrl ? "Download" : "Download on TeraBox"}
                    </Button>
                    {teraboxHref && (activeVideo.dlink || activeVideo.streamUrl) && <Button asChild variant="outline"><a href={teraboxHref} target="_blank" rel="noopener noreferrer"><ExternalLink />TeraBox</a></Button>}
                  </div>
                </div>
                {download && (
                  <div role="status" className="mt-4 animate-fade-up rounded-md border border-border bg-background p-3">
                    <div className="flex items-center justify-between gap-3 text-sm">
                      <span className="min-w-0 truncate">Downloading {download.name}</span>
                      <Button variant="ghost" size="sm" onClick={() => abortRef.current?.abort()}><X />Cancel</Button>
                    </div>
                    <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-muted" aria-hidden="true">
                      <div className={download.total ? "h-full rounded-full bg-primary transition-[width] duration-200" : "h-full w-1/3 animate-pulse rounded-full bg-primary"} style={download.total ? { width: `${Math.min(100, (download.received / download.total) * 100)}%` } : undefined} />
                    </div>
                    <p className="mt-2 font-mono text-xs text-muted-foreground">{formatBytes(download.received)}{download.total ? ` of ${formatBytes(download.total)}` : " received"}</p>
                  </div>
                )}
                {!download && downloadNote && (
                  <div role={downloadNote.kind === "error" ? "alert" : "status"} className={`mt-4 flex animate-fade-up flex-wrap items-center gap-x-3 gap-y-2 rounded-md border px-3 py-2.5 text-sm ${downloadNote.kind === "error" ? "border-destructive/30 bg-destructive/10 text-destructive" : "border-border bg-background text-muted-foreground"}`}>
                    {downloadNote.kind === "error" ? <AlertCircle className="h-4 w-4 shrink-0" /> : <CheckCircle2 className="h-4 w-4 shrink-0" />}
                    <span className="min-w-0 flex-1">{downloadNote.text}</span>
                    {downloadNote.file && <Button variant="outline" size="sm" onClick={() => handleDownload(downloadNote.file!)}><RotateCw />Retry download</Button>}
                  </div>
                )}
              </div>
            </div>

            {/* Multiple files */}
            {videoData.files.length > 1 && (
              <div className="mt-4 space-y-2">
                <h4 className="font-display text-sm font-semibold text-muted-foreground">
                  All Files ({videoData.files.length})
                </h4>
                {videoData.files.map((file) => (
                  <div
                    key={file.fsId}
                    className={`flex w-full items-center gap-3 rounded-md border p-3 text-left transition-colors ${
                      activeVideo.fsId === file.fsId ? "border-primary/50 bg-primary/5" : "border-border bg-card hover:border-primary/30"
                    }`}
                  >
                    <Button variant="ghost" onClick={() => { setActiveVideo(file); setPlaying(false); setVideoError(""); }} className="h-auto min-w-0 flex-1 justify-start gap-4 whitespace-normal p-1 text-left">
                    {file.thumbnail ? (
                      <img src={file.thumbnail} alt="" className="h-12 w-16 rounded-lg object-cover" />
                    ) : (
                      <FileVideo className="h-5 w-5 shrink-0 text-primary" />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-medium">{file.name}</p>
                      <p className="text-xs text-muted-foreground">{file.size}</p>
                    </div>
                    </Button>
                    <Button variant="ghost" size="icon" aria-label={`Download ${file.name}`} title={`Download ${file.name}`} disabled={!!download} onClick={() => handleDownload(file)}><Download /></Button>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default PlayerSection;
