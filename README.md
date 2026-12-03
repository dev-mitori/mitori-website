# getmitori.com

Mitori's website: one static page served by GitHub Pages at https://getmitori.com.

It reads https://updates.getmitori.com/stable/latest.json, which publishing a release in [dev-mitori/mitori-releases](https://github.com/dev-mitori/mitori-releases) writes, and offers that version's download with its notes. A new release needs no change here. Without JavaScript the button still forwards to the current download.

Preview locally with any static server, e.g. `python -m http.server`, then open http://localhost:8000.
