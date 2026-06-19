# FlexiWave Portfolio

Personal portfolio site for **Yongmin Choi (최용민)** — a freelance product / industrial designer.
A work-first "digital archive": white, near-black, minimal. Menu: **Main · Works · Awards**.

- **Repo:** https://github.com/june5455-del/Flexiwave
- **Firebase project:** `flexiwave-19b05` (Hosting + later Firestore / Storage / Auth / Functions)

## Status
Design / mockup phase — static front-end (vanilla HTML/CSS/JS), no backend yet.
Backend + admin CMS come next (see `PROGRESS.md`). Read `CLAUDE.md` first when continuing on a new machine.

## Run locally
```bash
node server.cjs            # static preview at http://localhost:5510
```
(Data is mock; `js/data.js` will be swapped for Firestore in the backend phase.)

## Structure
```
index.html   Main   — 6 featured works as wide blocks
works.html   Works  — full archive (masonry, filter)
awards.html  Awards — award-winning work
css/  js/  assets/img/
firebase.json .firebaserc — Firebase Hosting config (project flexiwave-19b05)
```

## Deploy (after `firebase login` with the owning account)
```bash
firebase deploy --only hosting
```
