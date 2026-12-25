# Unboxed a New Laser Engraver? First-Day Photo Engraving Checklist (xTool, Creality Falcon, Sculpfun + LightBurn)

If you just unboxed a **5W–20W diode laser** (xTool D1 Pro / S1 / M1, Creality Falcon2, Sculpfun S9 / S30, Ortur, AtomStack) and your very first basswood or slate photo turned into a dark muddy blob — or a creepy X-ray negative — you didn't break your machine.

Almost every first-day photo failure comes down to **3 physics mistakes** you can fix before you fire the laser.

![Live 1:1 and 2x Raw 1-Bit Dot Inspection — Basswood vs Black Slate](../assets/loupe-basswood-vs-slate-1600x900.png)

---

## 1. Stop Cranking DPI to 400–600 on a Diode Laser

A typical 10W–20W diode laser burns a **0.08–0.10 mm** spot on basswood (wider once heat bleed is included).
When you ask LightBurn for 400–500 DPI, the line spacing shrinks to **0.05–0.06 mm** — so every burn dot overlaps its neighbor and turns skin tones into solid black charcoal.

| Machine Class | Effective Burn Spot | Safe First-Photo DPI | LightBurn Line Interval | Recommended First Blank |
|---|---|---|---|---|
| **xTool D1 Pro / S1 / M1 (10W–20W)** | `0.08 – 0.10 mm` | `254 – 318 DPI` | `0.100 – 0.080 mm` | 3 mm Basswood / Black Slate Coaster |
| **Creality Falcon2 (12W–22W)** | `0.08 – 0.10 mm` | `254 DPI` (wood) / `318 DPI` (slate) | `0.100 – 0.080 mm` | Basswood / Anodized Business Card |
| **Sculpfun S9 / S30 Pro (5W–10W)** | `0.06 – 0.08 mm` | `254 – 318 DPI` | `0.100 – 0.080 mm` | Basswood / Slate / White Tile |
| **Ortur / AtomStack (10W–20W)** | `0.08 – 0.10 mm` | `254 DPI` | `0.100 mm` | Basswood / Leather Patch |

Calculate your exact non-overlapping DPI in 5 seconds: **[Laser Engraving DPI Calculator](https://www.phototolaser.com/tools/laser-engraving-dpi-calculator?utm_source=github&utm_medium=guide&utm_campaign=xmas_laser_2026)**

---

## 2. Inspect Raw 1-Bit Laser Dots at 1:1 / 2× Before Burning

Standard photo editors show smoothed grayscale pixels, which hide what your laser will actually fire.
Before exporting to LightBurn, inspect the **actual 1-bit black/white dither pattern** around the subject's eyes, teeth, and cheeks:

- **On Basswood (Dark Burn)**: Pure black dots = laser fires. If the cheeks or hair merge into solid black patches at 2× zoom, boost brightness/gamma slightly before burning.
- **On Black Slate / Dark Anodized Aluminum (Pale Mark)**: The laser bleaches dark stone into pale grey. You **must invert** the image before dithering so highlights fire pale dots and shadows stay dark slate.

You can check both side by side with the interactive **1:1 / 2× Loupe** (runs 100% locally in your browser, no photo upload needed):
- **[PhotoToLaser 2D Workbench & 1:1 Loupe](https://www.phototolaser.com/?utm_source=github&utm_medium=guide&utm_campaign=xmas_laser_2026)**
- **[LightBurn Pass-Through Photo Prep Tool](https://www.phototolaser.com/tools/lightburn-photo-prep?utm_source=github&utm_medium=guide&utm_campaign=xmas_laser_2026)**
- **[Black Slate Coaster Auto-Invert Tool](https://www.phototolaser.com/tools/black-slate?utm_source=github&utm_medium=guide&utm_campaign=xmas_laser_2026)**

---

## 3. Exact LightBurn Import Checklist (Zero Double-Dithering)

1. Set your **final physical size in mm** (e.g., `100 × 100 mm` for a slate coaster) *before* dithering.
2. Pick your substrate preset (**Basswood**, **Black Slate**, **Anodized Aluminum**, **Leather**, **Glass**, or **Norton White Tile**) and inspect the eyes with the **1:1 / 2× Loupe**.
3. Export the **Pass-Through Ready PNG**.
4. Import into LightBurn — **do not resize** inside LightBurn.
5. Open the Cut Settings Editor and toggle **`Pass-Through` ON** so LightBurn fires your exact 1-bit dots instead of resampling them into moiré stripes.
6. Run a **25 × 25 mm eye-crop scrap test** first (takes ~90 seconds and saves full blanks).

### Related Guides
- [Why Laser-Engraved Photos Turn Dark & Muddy on Basswood](https://www.phototolaser.com/blog/why-laser-engraved-photos-turn-dark-basswood?utm_source=github&utm_medium=guide&utm_campaign=xmas_laser_2026)
- [LightBurn Pass-Through vs Jarvis Dithering Explained](https://www.phototolaser.com/blog/lightburn-pass-through-vs-jarvis-dithering?utm_source=github&utm_medium=guide&utm_campaign=xmas_laser_2026)
- [Black Slate Photo Engraving Invert Guide](https://www.phototolaser.com/blog/black-slate-photo-engraving-invert-guide?utm_source=github&utm_medium=guide&utm_campaign=xmas_laser_2026)
