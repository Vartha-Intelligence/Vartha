# Demo videos: how they're made

## The two demos

| File | Shows | Length |
|---|---|---|
| `vartha-demo-dashboard` | **Business intelligence.** A dashboard window opens. Stripe, QuickBooks, HubSpot and Google Sheet sync one by one. Four KPIs count up, the 12-month revenue chart draws, and a cursor hovers the chart. Live activity rolls in. An alert says "31 calls missed after 6pm". The cursor clicks "Turn on Voice AI" and the alert turns green. | 14 s loop |
| `vartha-demo-automation` | **Automation.** A workflow runs step by step: missed call at 9:42 pm, Voice AI picks up, it understands the request, books Thursday 10:00, sends a WhatsApp confirmation, then updates the dashboard. A phone beside it shows the call transcript and the WhatsApp chat. Counters tick up. | 14 s loop |

Neither one names a business. The URL bar reads `your-business.dashboard`.

Each demo comes in five files: 1080p and 720p, each as WebM and MP4, plus a WebP poster. Each 1080p file is about 0.6 MB and each 720p file about 0.3 MB.

## Claude Design or Claude Code?

**Claude Code can do the whole thing on its own**, and that's how these two were made. Claude Design is useful for exploring the look first, but it doesn't turn animations into video files.

- **Claude Design** builds animations as web code (HTML and JavaScript). It exports HTML, PDF, PPTX, ZIP, Canva and a Claude Code handoff. It doesn't export MP4 or WebM. People get video out of it with third-party renderers ([example](https://www.claudevideoexport.com/blog/how-to-make-claude-design-animations-export-ready)), which record the page in a headless browser.
- **Claude Code** can write the animation and render it in one go, with nothing extra to install or pay for.

How these were built:

1. **Write the dashboard as plain HTML.** Every moving part is a function of time, exposed as `window.render(t)`. There are no timers and nothing random, so frame 212 always looks identical.
2. **Capture it with headless Chrome (Playwright).** For each frame at 30 fps, set `t`, then take a screenshot. That's 420 frames per video.
3. **Encode with ffmpeg**, to H.264 MP4 and VP9 WebM, at full size and 720p.

This is sharper than screen recording, because no frames are dropped and the loop is exact.

## Changing a video

Everything is in `demo-video-source/`:

```
base.css        shared look (Vartha tokens, window frame, sidebar, cursor)
common.js       timing helpers: kf() keyframes, prog(), easing, fake cursor, loop fade
demo1.html      dashboard demo   (DURATION = 14)
demo2.html      automation demo  (DURATION = 14)
stills.html     the six cursor-card snapshots + hero background
render.mjs      renders everything into ./out
```

Run it:

```bash
cd demo-video-source
npm i
npx playwright install chromium
npm run render          # or: node render.mjs demo1
```

You need `ffmpeg` installed (`sudo apt install ffmpeg`, or `brew install ffmpeg`).

Common edits:

- **Change numbers or labels.** Edit the HTML text, or the arrays at the top of the script (`TY`, `LY`, `LEADS`, `FEED`, `NODES`, `CALL`, `WA`).
- **Change timing.** Each element has start times in `render(t)` (for example `prog(t, 9.0, 9.6)` fades the alert in between 9.0 s and 9.6 s).
- **Change the cursor path.** Edit the `CURSOR` keyframes `[time, [x, y]]` and `CLICKS`.
- **Preview a moment without rendering.** Open the HTML file in Chrome and run `render(9.5)` in the console.

You can ask Claude Code something like: "In `demo-video-source/demo1.html`, change the alert to '12 leads waiting over a day' with a 'Turn on Speed to Lead' button, then run `node render.mjs demo1` and copy `out/*` into `public/media/`."

## Making a third demo later

1. Copy `demo2.html`.
2. Change the nodes and chat.
3. Add an entry to `VIDEOS` in `render.mjs`.
4. Render.
5. Use it on the page with `<DemoVideo stem="/media/your-new-name" label="..." />`.
