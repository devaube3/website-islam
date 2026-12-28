# LenteraHati Website & Download Portal

Official LenteraHati landing page, APK download hub, and Web PWA portal built with Next.js (`output: "export"`).

## Development

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production Static Export

For root domain hosting:

```bash
npm run build
```

For GitHub Pages subpath (`/website-islam`):

```bash
npm run build:gh
```

The exported static output is generated in `out/` and includes:

- `out/index.html` — Multi-language Next.js portal (`id`, `en`, `ar` RTL, `ja`)
- `out/downloads/LenteraHati-Release.apk` — Signed Android release APK (`v1.2.1`)
- `out/downloads/LenteraHati-Release.ipa` — iOS release package (`v1.2.0`, Unsigned `.ipa`)
- `out/app/` — Standalone LenteraHati Web PWA
- `out/manifest.json` & `out/sw.js` — Installable portal PWA assets
