# Laser Engraving DPI, Line Interval & Material Prep Cheat-Sheet

A practical, zero-fluff reference and tiny CLI calculator for **diode, CO₂, and MOPA fiber laser** photo engraving and **16-bit 3D relief** depth maps (LightBurn, xTool Creative Space, LaserGRBL, Glowforge).

> Want a visual browser preview across 6 materials (basswood, black slate, anodized aluminum, glass/acrylic, leather, white tile) plus an interactive spot-size calculator and 16-bit 3D relief generator? Try **[PhotoToLaser](https://www.phototolaser.com/?utm_source=github&utm_medium=readme)** (all 2D dithering runs locally in your browser—no photo uploads, 2 free exports daily without sign-up) or jump straight to the **[Laser Engraving DPI Calculator](https://www.phototolaser.com/tools/laser-engraving-dpi-calculator?utm_source=github&utm_medium=readme)**.

---


## 0. Free Download: 38-Subject True 16-Bit 3D Depth Map, Carved Brass Previews, 1-Bit Jarvis & 40mm Coin STL Library (v5.0)

Download our watermark-free **[Wave-5 5-Coin 40mm 3D Relief Pack v5.0 (28.3 MB ZIP)](https://github.com/Aimark-dai/laser-engraving-dpi-guide/releases/tag/v5.0-38-free-laser-packs)** — expanding the free library from 33 to **38 tested laser subjects** with **5 brand-new 40mm round challenge coins (#34–#38)**: **Celtic Dragon Knot, Grim Reaper & Scythe Gothic, Hummingbird & Hibiscus Floral Medallion, German Shepherd Pet Memorial Coin, and Classic V-Twin Chopper Engine Biker Coin**.

Need earlier packs as well? Grab **[Wave-4 Coins #26–#33 (v4.0)](https://github.com/Aimark-dai/laser-engraving-dpi-guide/releases/tag/v4.0-33-free-laser-packs)** and **[Packs #01–#25 Archive (v3.0)](https://github.com/Aimark-dai/laser-engraving-dpi-guide/releases/tag/v3.0-25-free-laser-packs)**.

Every Wave-5 coin pack (#34–#38) includes:
- **`depth16.png`** — True single-channel 16-bit grayscale heightmap (`I;16`, **61,900–65,200+ unique grey levels**, 318 DPI) — zero 8-bit concentric banding for LightBurn 3D Slice / xTool F1 Ultra / ComMarker B4 & B6
- **`preview-brass-render.png`** — 1024×1024 carved antique brass preview rendered 1:1 from `depth16.png`
- **`dither1bit-wood.png` & `dither1bit-slate-inverted.png`** — Pure 1-bit Jarvis PNGs (`mode=1`, 318 DPI embedded) for LightBurn `Pass-Through`
- **`coin-40mm.stl`** — **Watertight 40.0mm round challenge coin binary STL** (3.0mm solid base + 1.8mm sculpted relief = 4.8mm height, 87,120 triangles, 4.35 MB)
- **`params.json` + `README.md`** — Machine-ready LightBurn 3D Slice / xTool F1 Ultra / 20W Diode starting settings
- Full 38-subject index & settings: **[guides/free-38-laser-test-packs.md](guides/free-38-laser-test-packs.md)** (previous 33-pack index: [guides/free-33-laser-test-packs.md](guides/free-33-laser-test-packs.md))

![PhotoToLaser v5.0 — 5 New 40mm 3D Relief Challenge Coins (#34–#38)](assets/wave5-5-coin-showcase-grid.png)

---

## 1. Spot Size → Optimal DPI & LightBurn Line Interval Formula

Most muddy or over-burned laser portraits come from pushing 400–600 DPI on a laser whose real burn spot is 0.08–0.12 mm. Overlapping burn dots destroy midtones and eye catchlights.

- **Max non-overlapping DPI**: `DPI = 25.4 / spot_mm`
- **LightBurn Line Interval (mm)**: `interval_mm = 25.4 / DPI`
- **Recommended scrap-test range**: `80% – 100%` of the non-overlapping DPI (start lower on soft wood to prevent charring)

| Laser Type | Typical Effective Spot | Starting DPI | LightBurn Line Interval | Notes |
|---|---|---|---|---|
| **5W–20W Diode** | `0.08 – 0.10 mm` | `254 – 318 DPI` | `0.080 – 0.100 mm` | Enable **Pass-Through** if pre-dithered |
| **CO₂ (40W–100W)** | `0.10 – 0.12 mm` | `212 – 254 DPI` | `0.100 – 0.120 mm` | Slightly wider kerf on basswood/plywood |
| **MOPA / Fiber (20W–100W)** | `0.03 – 0.05 mm` | `508 – 635 DPI` | `0.040 – 0.050 mm` | Ideal for slate, brass coins, anodized aluminum |

---

## 2. Six-Material Starting Presets (2D Photo Engraving)

| Material | Invert Image? | Starting Dither | Starting DPI | What to Check on a 25 mm Eye-Crop Test |
|---|---|---|---|---|
| **Basswood / Birch** | **Off** (laser burns dark) | Jarvis | `254 DPI` | Separate dark hairs, crisp eye catchlight |
| **Black Slate** | **On** (laser marks pale) | Stucki | `318 DPI` | Bright highlights without blown-out cheeks |
| **Dark Anodized Aluminum** | **On** (ablation marks bright) | Atkinson | `381 DPI` | Clean edge contrast without over-melting coating |
| **Glass / Acrylic** | **On** (frosted pale mark) | Atkinson | `254 DPI` | Even frosting without micro-chipping |
| **Laser-Safe Leather** | **Off** (warm dark burn) | Atkinson | `254 DPI` | Visible grain in shadows, no deep charring |
| **White Tile (Norton Method)** | **Off** (dark TiO₂ mark) | Jarvis | `318 DPI` | Even black dots, clean highlight separation |

---

## 3. LightBurn Pass-Through Checklist

1. Lock your **final physical width & height in mm** before dithering.
2. Pre-dither at your target DPI (`Jarvis` / `Stucki` / `Atkinson`) and export as PNG or 1-bit BMP.
3. In LightBurn's Cut Settings Editor, turn **ON `Pass-Through`** so LightBurn fires your exact 1-bit dots instead of re-dithering and creating moiré banding.
4. Before committing to a full blank, burn a **25 × 25 mm crop around one eye + cheek highlight** on scrap.

---

## 4. 8-Bit vs. 16-Bit Depth Maps for LightBurn 3D Slice

An **8-bit grayscale PNG** only stores **256 height steps** (0–255). Stretching 256 steps across 60–120 slices in LightBurn 3D Slice produces concentric "topographic rings" on smooth cheeks and curves.

A true **16-bit grayscale PNG** stores up to **65,536 height levels**, eliminating quantization stair-stepping on brass coins, black slate, and hardwood reliefs. You can generate and preview 16-bit depth maps locally in your browser with the **[PhotoToLaser 3D Relief Tool](https://www.phototolaser.com/tools/lightburn-3d-depth-map?utm_source=github&utm_medium=readme)**.

---

## 5. Material-Specific Workshop Checklists (with Real Before/After Previews)

- **[Unboxed a New Laser? First-Day Photo Engraving Checklist (xTool / Creality Falcon / Sculpfun + LightBurn)](guides/christmas-new-laser-first-photo-checklist.md)** — Spot-size DPI table, **1:1 / 2× raw 1-bit dot Loupe** check, dark-substrate auto-invert, and LightBurn Pass-Through setup so your very first wood or slate photo never burns muddy.
- **[Norton White Tile Method (NWT) Cat Portrait Checklist](guides/norton-white-tile-cat-checklist.md)** — TiO₂ spray prep, Jarvis dithering + gamma boost, 318 DPI diode baseline, zero washed-out whiskers.
- **[Fiber Laser 3D Relief Brass Coin Checklist](guides/fiber-3d-relief-coin-checklist.md)** — True 16-bit depth maps (65,535 levels) for LightBurn 3D Slice, 128–256 pass strategy, clean-up pass settings.
- **[Black Anodized Aluminum & Black Slate Invert Checklist](guides/anodized-aluminum-invert-checklist.md)** — 5-step invert order so dark coated blanks don't print as photo negatives.

![Live 1:1 and 2x Raw 1-Bit Dot Loupe — Basswood vs Black Slate](assets/loupe-basswood-vs-slate-1600x900.png)

![Norton White Tile Cat Before/After](assets/cat-white-tile-ba.png)

![Fiber Laser Brass Coin 16-Bit Depth Map](assets/lion-3d-coin-ba.png)

---

## 6. Zero-Dependency CLI Calculator

Requires Node.js 18+:

```bash
node dpi-calculator.mjs --spot 0.08 --width 150 --height 112.5
```

Outputs suggested DPI, 80%–100% scrap test range, LightBurn line interval (mm), and exact output pixel dimensions.

---

## License

MIT — use freely in your shop or workshop notes.
