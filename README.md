# qcepta

**Interactive 3D visualizations and step-by-step proofs for mathematics concepts.**

qcepta turns abstract 3D geometry and algebraic derivations into hands-on, browser-based visual labs. Each module pairs a real-time interactive 3D canvas with toggleable construction layers and guided step-by-step solutions—built with zero external dependencies so it runs smoothly offline and on mobile devices.

## Live Demo

- **Home (Module Hub):** [https://nareshk-18.github.io/qcepta/](https://nareshk-18.github.io/qcepta/)
- **Direction Cosines & Ratios 3D Lab:** [https://nareshk-18.github.io/qcepta/maths/direction-cosines/](https://nareshk-18.github.io/qcepta/maths/direction-cosines/)

## Features

- **Interactive 3D Viewport:** Drag to orbit, pinch-to-zoom on touchscreens or scroll-to-zoom on desktop, and reset the camera view at any time.
- **Toggleable Construction Layers:** Show or hide individual geometric elements (cubes, diagonals, rays, planes, triangles) to isolate relationships.
- **Step-by-Step Proofs:** Reveal algebraic derivations one step at a time or expand the full solution with intuition notes.
- **Mobile-First & Responsive:** Horizontal question switcher on small screens, touch-friendly controls, and scrollable math blocks.
- **Dark & Light Themes:** Persistent theme preference across pages.
- **100% Offline Ready:** Pure HTML, CSS, and vanilla JavaScript with no build step or external CDN dependencies.

## Modules

### Mathematics — Direction Cosines & Ratios ([`maths/direction-cosines/`](maths/direction-cosines/))

An interactive 3D geometry lab covering 8 classic problems:

1. Ray & 4 Cube Diagonals ($\cos^2\alpha + \cos^2\beta + \cos^2\gamma + \cos^2\delta = \frac{4}{3}$)
2. $l + m + n = 0$ & $l^2 + m^2 - n^2 = 0$
3. $3l + m + 5n = 0$ & $6mn - 2nl + 5lm = 0$
4. Angle Between 2 Cube Diagonals
5. $l + m + n = 0$ & $mn - 2nl - 2lm = 0$
6. $l - 5m + 3n = 0$ & $7l^2 + 5m^2 - 3n^2 = 0$
7. Angles of Triangle $A, B, C$
8. Classify Triangle by Sides

## Project Structure

```text
qcepta/
├── .nojekyll
├── index.html                  # Landing page & module hub
├── README.md
└── maths/
    └── direction-cosines/
        ├── index.html          # Direction Cosines 3D lab UI
        └── app.js              # 3D renderer, touch/mouse controls & problem data
```

## Run Locally

```bash
git clone https://github.com/nareshk-18/qcepta.git
cd qcepta
```

Open `index.html` (or `maths/direction-cosines/index.html`) directly in any modern browser.
