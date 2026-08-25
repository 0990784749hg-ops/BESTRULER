# Pixel Online Ruler

Pixel Online Ruler is a browser-based measurement tool that renders accurate, calibrated rulers along any viewport edge.

## Features

- Toggle rulers on the top, right, bottom, and left viewport edges.
- Measure in millimetres (`mm`), centimetres (`cm`), or inches (`in`).
- Calibrate the display with one of three methods:
  - Auto-detect device estimate
  - Screen diagonal
  - Credit card reference (85.60 mm)
- Save calibration method, pixels-per-millimetre value, and selected unit in `localStorage`.
- Use fullscreen mode for an unobstructed measuring surface.
- Responsive controls and calibration dialog for desktop and mobile screens.

## Development

```sh
npm install
npm run dev
npm run build
npm run preview
```

`npm run build` generates the deployable static site in `dist/`.
