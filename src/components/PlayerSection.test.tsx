import { describe, it, expect, vi, beforeEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";

const invoke = vi.fn();
vi.mock("@/integrations/supabase/client", () => ({ supabase: { functions: { invoke: (...a: unknown[]) => invoke(...a) } } }));
vi.mock("hls.js", () => ({ default: class { static isSupported() { return false; } } }));

import PlayerSection from "./PlayerSection";

const file = { name: "sample.mp4", size: "1 MB", sizeBytes: 1, thumbnail: "", isVideo: true, dlink: "", fsId: "1" };
const LINK = "https://www.terabox.com/s/1synthetic";

function type(value: string) {
  fireEvent.change(screen.getByLabelText("TeraBox video URL"), { target: { value } });
}

describe("PlayerSection", () => {
  beforeEach(() => invoke.mockReset());

  it("rejects a non-TeraBox link without calling the backend", () => {
    render(<PlayerSection />);
    type("https://example.com/video");
    fireEvent.click(screen.getByRole("button", { name: /watch video/i }));
    expect(screen.getByRole("alert")).toHaveTextContent("valid TeraBox URL");
    expect(invoke).not.toHaveBeenCalled();
  });

  it("sends only one request for repeated submissions", async () => {
    let resolve!: (v: unknown) => void;
    invoke.mockReturnValue(new Promise((r) => { resolve = r; }));
    render(<PlayerSection />);
    type(LINK);
    const input = screen.getByLabelText("TeraBox video URL");
    fireEvent.keyDown(input, { key: "Enter" });
    fireEvent.keyDown(input, { key: "Enter" });
    expect(invoke).toHaveBeenCalledTimes(1);
    resolve({ data: { success: true, data: { title: "t", files: [file] } }, error: null });
    expect(await screen.findByText("sample.mp4")).toBeInTheDocument();
  });

  it("shows a friendly error and hides backend details", async () => {
    invoke.mockResolvedValue({ data: null, error: new Error("internal stack trace") });
    render(<PlayerSection />);
    type(LINK);
    fireEvent.click(screen.getByRole("button", { name: /watch video/i }));
    const alert = await screen.findByRole("alert");
    expect(alert).toHaveTextContent("couldn't read this TeraBox link");
    expect(alert).not.toHaveTextContent("stack trace");
  });

  it("lets keyboard users start playback with a real button", async () => {
    invoke.mockResolvedValue({ data: { success: true, data: { title: "t", files: [file] } }, error: null });
    render(<PlayerSection />);
    type(LINK);
    fireEvent.click(screen.getByRole("button", { name: /watch video/i }));
    const play = await screen.findByRole("button", { name: "Play sample.mp4" });
    expect(play.tagName).toBe("BUTTON");
    play.focus();
    expect(play).toHaveFocus();
    fireEvent.click(play);
    await waitFor(() => expect(document.querySelector("video")).not.toBeNull());
  });
});
