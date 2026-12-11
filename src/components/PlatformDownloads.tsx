import { useId, useState } from "react";
import { useI18n } from "@/i18n";
import { track } from "@/lib/analytics";
import { DOWNLOAD_FALLBACK, PLATFORMS, useLatestReleases, type Platform } from "@/lib/release";

/** Explicit choices avoid guessing a Mac's processor or offering the wrong OS. */
export function PlatformDownloads({ placement }: { placement: string }) {
  const { download } = useI18n().t;
  const releases = useLatestReleases();
  const [platform, setPlatform] = useState<Platform>("windows");
  const id = useId();
  const release = releases[platform];
  const href = release?.href ?? (platform === "windows" ? DOWNLOAD_FALLBACK : null);
  const name = download.platforms[platform];
  const steps = release?.package === "msix" ? download.msix
    : platform === "macos" ? download.dmg
    : platform === "linux" ? download.appimage
    : download.exe;

  return (
    <div>
      <label htmlFor={id} className="mb-2 block text-sm font-medium text-fg">{download.platformLabel}</label>
      <select
        id={id}
        value={platform}
        onChange={(event) => setPlatform(event.target.value as Platform)}
        className="mb-6 w-full max-w-sm rounded-xl border border-line bg-panel px-4 py-3 text-fg"
      >
        {PLATFORMS.map((target) => <option key={target} value={target}>{download.platforms[target]}</option>)}
      </select>
      <div className="grid gap-8 lg:grid-cols-2" aria-live="polite">
        <div>
          {href ? (
            <a
              href={href}
              onClick={() => track("download_clicked", {
                platform, version: release?.version ?? null, package: release?.package ?? null, placement,
              })}
              className="inline-flex min-h-12 items-center rounded-full bg-fg px-6 py-3 font-semibold text-ink transition hover:opacity-85"
            >
              {release ? download.buttonVersion(release.version, name) : download.button(name)}
            </a>
          ) : (
            <p className="rounded-xl border border-line bg-panel p-4 text-soft" role="status">{download.unavailable}</p>
          )}
          {release && <p className="mt-3 text-sm text-muted">{download.released(release.version, release.date)}</p>}
          <p className="mt-2 text-sm text-muted">{release?.minimumSystem ?? download.requirements[platform]}</p>
          {release?.status === "preview" && platform !== "windows" && (
            <p className="mt-4 rounded-xl border border-accent/40 bg-accent/10 p-4 text-sm text-body">
              <strong>{download.preview}</strong>{" "}{download.previewNotes[platform]}
            </p>
          )}
          {href && (
            <>
              <h3 className="mt-8 font-medium text-fg">{download.installing}</h3>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-soft marker:text-muted">
                {steps.map((step, index) => <li key={index}>{step}</li>)}
              </ol>
              <p className="mt-4 text-sm text-muted">{download.updates}</p>
            </>
          )}
        </div>
        {release && release.notes.length > 0 && (
          <div className="rounded-2xl border border-line bg-panel p-6">
            <h3 className="font-medium text-fg">{download.whatsNew(release.version)}</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-soft marker:text-muted [&_code]:text-fg [&_strong]:text-fg">
              {release.notes.map((note, index) => <li key={index} dangerouslySetInnerHTML={{ __html: note }} />)}
            </ul>
          </div>
        )}
      </div>
      <p className="mt-8 border-t border-line pt-5 text-sm text-muted">{download.libraryTransfer}</p>
    </div>
  );
}
