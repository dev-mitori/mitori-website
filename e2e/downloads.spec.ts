import { expect, test } from "@playwright/test";

test("chooses the Mac installer and explains its preview status", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("mitori-gate", "6767"));
  await page.route("https://updates.getmitori.com/stable/**", async (route) => {
    if (route.request().url().includes("macos-aarch64")) {
      return route.fulfill({ json: {
        version: "0.5.0", pub_date: "2026-12-11T12:00:00Z",
        platforms: { "darwin-aarch64": { url: "https://example.com/Mitori.app.tar.gz", signature: "signed-update" } },
        download: {
          url: "https://example.com/Mitori-aarch64.dmg", package: "dmg",
          sha256: "a".repeat(64), status: "preview", minimumSystem: "macOS 14.4+ · Apple Silicon",
        },
      } });
    }
    return route.fulfill({ status: 404 });
  });
  await page.goto("/#download");
  await page.getByLabel("Operating system").selectOption("macos");
  await expect(page.getByRole("link", { name: "Download Mitori 0.5.0 for macOS · Apple Silicon" }))
    .toHaveAttribute("href", "https://example.com/Mitori-aarch64.dmg");
  await expect(page.getByText("Unverified preview. We have not yet tested on a Mac. Installation, playback and updates may have bugs.")).toBeVisible();
  await expect(page.getByText("Open the DMG and drag Mitori into Applications.")).toBeVisible();
  await expect(page.getByText("macOS 14.4+ · Apple Silicon", { exact: true })).toBeVisible();
  await expect(page.getByText(/provisionally macOS 13\.3/)).toHaveCount(0);
  await page.getByLabel("Operating system").scrollIntoViewIfNeeded();
  await expect(page.getByLabel("Operating system")).toBeInViewport();
  await page.getByRole("link", { name: "Download Mitori 0.5.0 for macOS · Apple Silicon" }).hover();
  await page.screenshot({ path: test.info().outputPath("mac-download.png"), animations: "disabled" });
});

test("the German thank-you page offers the Linux package and shared Licence", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("mitori-gate", "6767"));
  await page.route("https://updates.getmitori.com/stable/**", async (route) => {
    if (!route.request().url().includes("linux-x86_64")) return route.fulfill({ status: 404 });
    return route.fulfill({ json: {
      version: "0.6.1", pub_date: "2026-12-11T12:00:00Z",
      download: {
        url: "https://example.com/Mitori-x86_64.AppImage", package: "appimage",
        sha256: "b".repeat(64), status: "preview",
      },
    } });
  });
  await page.goto("/de/thanks/");
  await page.getByLabel("Betriebssystem").selectOption("linux");
  await expect(page.getByRole("link", { name: "Mitori 0.6.1 für Linux · x86_64 herunterladen" }))
    .toHaveAttribute("href", "https://example.com/Mitori-x86_64.AppImage");
  await expect(page.getByText(/drei Aktivierungen für Windows, macOS und Linux zusammen/)).toBeVisible();
});

for (const [path, activations] of [
  ["/", "3 Activations shared across Windows, macOS and Linux"],
  ["/de/", "3 Aktivierungen für Windows, macOS und Linux zusammen"],
  ["/pt-br/", "3 ativações compartilhadas entre Windows, macOS e Linux"],
] as const) {
  test("explains the shared Licence on " + path, async ({ page }) => {
    await page.addInitScript(() => localStorage.setItem("mitori-gate", "6767"));
    await page.route("https://updates.getmitori.com/stable/**", (route) => route.fulfill({ status: 404 }));
    await page.goto(path);
    await expect(page.getByText(activations)).toBeVisible();
  });
}

test("a slow Mac feed does not hold up the Portuguese Linux download", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("mitori-gate", "6767"));
  await page.route("https://updates.getmitori.com/stable/**", async (route) => {
    if (route.request().url().includes("macos-aarch64")) return;
    if (!route.request().url().includes("linux-x86_64")) return route.fulfill({ status: 404 });
    return route.fulfill({ json: {
      version: "0.6.1", pub_date: "2026-12-11T12:00:00Z",
      download: {
        url: "https://example.com/Mitori-x86_64.AppImage", package: "appimage",
        sha256: "b".repeat(64), status: "preview",
      },
    } });
  });
  await page.goto("/pt-br/#download");
  await page.getByLabel("Sistema operacional").selectOption("linux");
  await expect(page.getByRole("link", { name: "Baixar o Mitori 0.6.1 para Linux · x86_64" }))
    .toHaveAttribute("href", "https://example.com/Mitori-x86_64.AppImage");
});

test("an unavailable Linux download never falls back to Windows", async ({ page }) => {
  await page.addInitScript(() => localStorage.setItem("mitori-gate", "6767"));
  await page.route("https://updates.getmitori.com/stable/**", async (route) => {
    if (route.request().url() !== "https://updates.getmitori.com/stable/latest.json") return route.fulfill({ status: 404 });
    return route.fulfill({ json: {
      version: "0.4.0", pubDate: "2026-12-10T12:00:00Z", url: "https://example.com/Mitori-setup.exe",
    } });
  });
  await page.goto("/#download");
  await page.getByLabel("Operating system").selectOption("linux");
  await expect(page.getByRole("status")).toHaveText("This platform's download is currently unavailable. Please try again later.");
  await expect(page.getByRole("link", { name: /Download.*Linux/ })).toHaveCount(0);
  await page.getByLabel("Operating system").selectOption("windows");
  await expect(page.getByRole("link", { name: "Download Mitori 0.4.0 for Windows" }))
    .toHaveAttribute("href", "https://example.com/Mitori-setup.exe");
});
