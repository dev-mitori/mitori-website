# getmitori.com

Mitori's website: one static page served by GitHub Pages at https://getmitori.com.

It reads https://updates.getmitori.com/stable/latest.json, which publishing a release in [dev-mitori/mitori-releases](https://github.com/dev-mitori/mitori-releases) writes, and offers that version's download with its notes. A new release needs no change here. Without JavaScript the button still forwards to the current download.

Preview locally with any static server, e.g. `python -m http.server`, then open http://localhost:8000.

Analytics: PostHog web analytics (EU, the same project as the app), only on getmitori.com, so local previews send nothing. It runs cookieless (no cookies or storage, so no consent banner), which needs *cookieless server hash mode* on in the project's settings. Pageviews come by themselves; the download button sends `download_clicked` with the version and package. Events carry `app: website`, the app's `app: desktop`.
