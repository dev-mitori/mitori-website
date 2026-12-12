import { afterEach, describe, expect, it, vi } from "vitest";
import { loadRelease, parseRelease } from "./release";

afterEach(() => vi.unstubAllGlobals());

describe("platform downloads", () => {
  it("offers the Mac DMG instead of the updater archive", () => {
    const release = parseRelease({
      version: "0.5.0",
      pub_date: "2026-12-11T12:00:00Z",
      notes: "- Better seeking",
      platforms: {
        "darwin-aarch64": { url: "https://example.com/Mitori.app.tar.gz", signature: "signed-update" },
      },
      download: {
        url: "https://example.com/Mitori-aarch64.dmg",
        package: "dmg",
        sha256: "a".repeat(64),
        status: "preview",
        minimumSystem: "macOS 13.3+",
      },
    }, "macos", "en");

    expect(release).toMatchObject({
      platform: "macos",
      version: "0.5.0",
      href: "https://example.com/Mitori-aarch64.dmg",
      package: "dmg",
      status: "preview",
      minimumSystem: "macOS 13.3+",
    });
  });

  it.each([
    null,
    {},
    { version: "0.5.0", pub_date: "2026-12-11T12:00:00Z", url: "https://example.com/Mitori-setup.exe" },
    {
      version: "0.5.0", pub_date: "2026-12-11T12:00:00Z",
      download: { url: "https://example.com/Mitori-setup.exe", package: "exe", sha256: "a".repeat(64), status: "preview" },
    },
    {
      version: "0.5.0", pub_date: "2026-12-11T12:00:00Z",
      download: { url: "https://example.com/Mitori.app.tar.gz", package: "dmg", sha256: "a".repeat(64), status: "preview" },
    },
    {
      version: "0.5.0", pub_date: "not-a-date",
      download: { url: "https://example.com/Mitori.dmg", package: "dmg", sha256: "a".repeat(64), status: "preview" },
    },
    {
      version: "0.5.0", pub_date: "2026-12-11T12:00:00Z",
      download: { url: "javascript:alert(1)", package: "dmg", sha256: "a".repeat(64), status: "preview" },
    },
    {
      version: "0.5.0", pub_date: "2026-12-11T12:00:00Z",
      download: { url: "https://example.com/Mitori.dmg", package: "dmg", sha256: "not-a-hash", status: "preview" },
    },
  ])("leaves an unavailable or invalid Mac release unavailable", (feed) => {
    expect(parseRelease(feed, "macos", "en")).toBeNull();
  });

  it("keeps the existing Windows EXE and MSIX download contract", () => {
    const feed = { version: "0.4.0", pubDate: "2026-12-10T12:00:00Z", notes: "- Windows update" };
    expect(parseRelease({ ...feed, url: "https://example.com/Mitori-setup.exe" }, "windows", "en"))
      .toMatchObject({ href: "https://example.com/Mitori-setup.exe", package: "exe", platform: "windows", status: "supported" });
    expect(parseRelease({ ...feed, url: "https://example.com/Mitori.msix" }, "windows", "en"))
      .toMatchObject({ href: "https://updates.getmitori.com/stable/Mitori.appinstaller", package: "msix" });
  });

  it("loads independent platform versions and keeps a failed target unavailable", async () => {
    vi.stubGlobal("fetch", async (url: string) => {
      if (url === "https://updates.getmitori.com/stable/latest.json") return new Response("unavailable", { status: 503 });
      if (url === "https://updates.getmitori.com/stable/macos-aarch64/latest.json") throw new Error("offline");
      return Response.json({
        version: "0.6.1",
        pub_date: "2026-12-11T12:00:00Z",
        notes: "- English notes\n\n## Deutsch\n- Linux-Import verbessert",
        download: {
          url: "https://example.com/Mitori-x86_64.AppImage",
          package: "appimage",
          status: "preview",
          sha256: "b".repeat(64),
        },
      });
    });

    const [windows, macos, linux] = await Promise.all([
      loadRelease("windows", "de"), loadRelease("macos", "de"), loadRelease("linux", "de"),
    ]);
    expect(windows).toBeNull();
    expect(macos).toBeNull();
    expect(linux).toMatchObject({
      version: "0.6.1", package: "appimage", platform: "linux", status: "preview", notes: ["Linux-Import verbessert"],
    });
  });
});
