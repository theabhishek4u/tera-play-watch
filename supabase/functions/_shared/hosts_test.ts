import { assert, assertFalse } from "https://deno.land/std@0.224.0/assert/mod.ts";
import { isAllowedHost, parseAllowedUrl } from "./hosts.ts";

Deno.test("allows TeraBox domains and subdomains", () => {
  assert(isAllowedHost("terabox.com"));
  assert(isAllowedHost("dm.terabox.app"));
  assert(isAllowedHost("d8.freeterabox.com"));
});
Deno.test("rejects look-alike hosts", () => {
  assertFalse(isAllowedHost("terabox.com.example.org"));
  assertFalse(isAllowedHost("evilterabox.com"));
  assertFalse(isAllowedHost("example.com"));
});
Deno.test("requires plain https", () => {
  assertFalse(!!parseAllowedUrl("http://terabox.com/s/1abc"));
  assertFalse(!!parseAllowedUrl("https://user:pw@terabox.com/"));
  assertFalse(!!parseAllowedUrl("https://terabox.com:8443/"));
  assertFalse(!!parseAllowedUrl("not a url"));
  assert(!!parseAllowedUrl("https://www.terabox.com/s/1abc"));
});
