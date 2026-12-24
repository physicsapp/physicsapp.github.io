# Tests for opening, saving and updating the app

Not part of the app. This branch never goes to `main`. Use it after changing `sw.js`, `index.html`, or `updates.js`, `offline.js`,
`saved-files.js`, `load-chapters.js` or `router.js` in `js/core/`.

## Setup

1. Clone the app to `/home/claude/repo/app` and copy these files to `/home/claude/cold`.
2. `openssl req -x509 -newkey rsa:2048 -nodes -keyout k.pem -out c.pem -days 3650 -subj /CN=localhost`
3. Make the pretend sites in `www/`: `live`, `prev` and `back` from older commits (`git archive`), then `bash mkroots.sh` for the rest.
   For the tests that move a phone from the old way of saving, `live` has to be 12/23h (commit e43f6e6) and `prev` 12/23g (f0aba6c).
   `back` is `live` with `APP_VERSION` changed to BACK. Run `mkroots.sh` again after every change to the app.
4. The version numbers 12/24a and 12/23h are written out in `mkroots.sh`, `check.js`, `cuts.js`, `back.js` and `s_*.json`. Change them.
5. `NOAGE=1 QUIETLOSS=1 node site.js 8600 &` is the pretend GitHub Pages. Port 8601 sets the connection, the version on the site, no
   signal, and downloads that get cut off.

Chrome comes from Playwright (`/opt/npm-tools/node_modules/playwright`). Safari's engine is WebKitGTK:
`apt-get install gir1.2-webkit2-4.1 python3-gi xvfb`, run with `/usr/bin/python3.12`. A newer one (2.54, like iOS 27) was put in
`/opt/newkit` with `debootstrap` from Ubuntu `tenacious` and `tenacious-proposed`, with `/proc`, `/sys`, `/dev` and `/home/claude/cold`
mounted inside. Unmount those before deleting it.

## What each one does

| File | What it checks |
|---|---|
| `check.js [first,edits,quick,updates,crash,losses,book,moving]` | Everything the app does with saved files, in Chrome |
| `cuts.js [gh]` | Hundreds of downloads that end too early: nothing damaged may be saved. `gh`: the site tells each file's size in its etag |
| `back.js` | Going back to the old version and to the new one again, with progress kept |
| `stress.js` | Opening again and again with edits arriving and no signal |
| `flow.py <phone> s_off.json`, `s_edit.json` or `s_up.json` | Airplane mode, edits and updates in Safari's engine (`PROG=flow.py ./kit.sh old ...`) |
| `phone.sh old next data/N [book]` | Makes a phone that has the app saved, for the timings below |
| `bench.py data/N next '' '.chlist .secrow' cell 7` | Cold openings in Safari's engine: airplane, wifi, cell, weak. `KIT=new` for the newer engine |
| `move.py old LB cell 2,3,60` | A phone with the old way of saving that meets the new version |
| `tapbench.py old 4` | How long taps take after a cold opening |
| `pages.js`, `tap.js`, `first2.js` | Every page against the live version, quick taps on a slow first visit, first visit timings (own test site, `server.js`, with `t/old` and `t/new`) |
