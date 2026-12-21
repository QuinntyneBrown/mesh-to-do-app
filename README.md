# Mesh To Do

A small offline JavaScript task list built to check a three-computer Tutti workflow. Add, complete, reopen, filter and delete tasks or clear completed items. Each browser keeps its own list. The computers share software jobs, not your tasks.

## Run

With Node.js 22 or newer, run `npm run build` and open `dist/index.html` in a modern browser. The standalone file has no runtime dependencies. Keep it at the same path, since local file storage is browser and path dependent. If storage is unavailable or damaged, the app displays a warning and keeps changes in memory.

## Test

```sh
npm ci
npx playwright install chromium
npm test
```

The suite rebuilds the file and runs Node model tests and Chromium journeys at phone and desktop widths. See [the demo issue](docs/issues/001-demo.md) for the verification record.
