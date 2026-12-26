// Files above this size go straight to the browser's own download manager,
// so a very large video is never held in the page's memory.
export const IN_PAGE_DOWNLOAD_LIMIT = 300 * 1024 * 1024;

type Options = { signal?: AbortSignal; onProgress?: (received: number, total: number) => void };

/** Downloads a URL in the page, reporting progress, then hands the file to the browser. */
export async function saveFromUrl(url: string, name: string, { signal, onProgress }: Options = {}): Promise<void> {
  const res = await fetch(url, { signal });
  const type = res.headers.get("content-type") || "";
  // The relay answers with JSON or HTML only when it has no video to send.
  if (!res.ok || !res.body || /json|text\/html/i.test(type)) throw new Error("download_failed");
  const total = Number(res.headers.get("content-length")) || 0;
  const reader = res.body.getReader();
  const chunks: BlobPart[] = [];
  let received = 0;
  let last = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    chunks.push(value as unknown as BlobPart);
    received += value.byteLength;
    const now = Date.now();
    if (now - last > 150) { last = now; onProgress?.(received, total); }
  }
  if (received === 0) throw new Error("download_failed");
  onProgress?.(received, total);
  const href = URL.createObjectURL(new Blob(chunks, { type: type || "application/octet-stream" }));
  const a = document.createElement("a");
  a.href = href;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(href), 60_000);
}

export function formatBytes(bytes: number): string {
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  if (bytes < 1024 * 1024 * 1024) return `${(bytes / 1024 / 1024).toFixed(1)} MB`;
  return `${(bytes / 1024 / 1024 / 1024).toFixed(2)} GB`;
}
