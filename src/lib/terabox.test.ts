import { describe, it, expect } from "vitest";
import { isTeraBoxUrl } from "./terabox";

describe("isTeraBoxUrl", () => {
  it("accepts TeraBox share links and subdomains", () => {
    expect(isTeraBoxUrl("https://www.terabox.com/s/1abcDEF")).toBe(true);
    expect(isTeraBoxUrl("https://1024terabox.com/s/1xyz")).toBe(true);
  });
  it("rejects look-alike and non-URL input", () => {
    expect(isTeraBoxUrl("https://terabox.com.example.org/s/1a")).toBe(false);
    expect(isTeraBoxUrl("https://example.com/?u=terabox")).toBe(false);
    expect(isTeraBoxUrl("terabox")).toBe(false);
    expect(isTeraBoxUrl("javascript:terabox.com")).toBe(false);
  });
});
