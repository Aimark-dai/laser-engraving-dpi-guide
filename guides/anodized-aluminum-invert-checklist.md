# Black Anodized Aluminum & Black Slate Invert Checklist

A quick workshop reference for **dark coated materials** where the laser creates a **light/frosted mark** instead of a dark burn (black anodized aluminum, powder-coated tumblers, black slate, painted tiles, and acrylic).

> Interactive browser preview with auto-invert, millimeter sizing, and 1-bit BMP/PNG export (100% local, zero photo uploads):
> - **[Anodized Aluminum Photo Prep](https://www.phototolaser.com/tools/anodized-aluminum?utm_source=github&utm_medium=readme)**
> - **[Black Slate Photo Prep](https://www.phototolaser.com/tools/black-slate?utm_source=github&utm_medium=readme)**
> - **[Pet Portrait Laser Prep](https://www.phototolaser.com/tools/pet-portrait-laser-engraving?utm_source=github&utm_medium=readme)**

---

## 1. The 5-Step Invert Order (Do Not Invert Last)

1. **Crop & lock final physical dimensions (mm)** at your laser's real spot-size DPI (`254–318 DPI` for 10W–20W diode, `381–508 DPI` for MOPA/fiber).
2. **Remove busy backgrounds** on pet/family portraits so the outer dark anodizing frames the subject cleanly.
3. **Apply gentle midtone lift (`gamma 1.15–1.25`) BEFORE inverting** so cheeks and fur don't blow out into flat chalky white.
4. **Invert luminance** (`255 - gray`) so bright areas of the photo fire the laser and shadows stay natural black coating.
5. **Dither with Atkinson or Jarvis**, export PNG or 1-bit BMP, and turn **ON `Pass-Through`** in LightBurn.

## 2. Quick Material Comparison

| Material | Laser Mark Tone | Invert Image? | Best Starting Dither | Starting DPI | Common Pitfall |
|---|---|---|---|---|---|
| **Black Anodized Aluminum** | Bright frosted silver/white | **YES** | Atkinson / Jarvis | `318–381 DPI` | Too much DPI melts adjacent dye into muddy gray |
| **Black Slate Coaster** | Pale gray/white | **YES** | Stucki / Jarvis | `254–318 DPI` | Forgetting to invert produces creepy photo-negative faces |
| **Powder-Coated Tumbler** | Exposed stainless steel | **YES** | Atkinson | `254–318 DPI` | Forgetting rotary diameter calibration distorts faces |
| **Basswood / Birch** | Dark brown/black char | **NO** | Jarvis | `254 DPI` | Pushing 500+ DPI causes overlapping burn dots & muddy dark shadows |

## 3. The 25 × 25 mm Eye-Crop Test Rule

Never commit a 30-minute pass on a fresh blank before testing:
- Keep final physical width/height & DPI identical to the final piece.
- Crop a **25 × 25 mm square** covering one eye catchlight + fur/skin highlight.
- Run 2–3 fast tests on a scrap corner (changing speed/power by ±10% only), note the winning numbers, then burn the full piece with `Pass-Through` enabled.

---

### Related Guides on PhotoToLaser
- [Why Laser-Engraved Photos Turn Dark on Basswood](https://www.phototolaser.com/blog/why-laser-engraved-photos-turn-dark-basswood?utm_source=github&utm_medium=readme)
- [Black Slate Photo Engraving Invert Guide](https://www.phototolaser.com/blog/black-slate-photo-engraving-invert-guide?utm_source=github&utm_medium=readme)
- [LightBurn Pass-Through vs. Jarvis Dithering](https://www.phototolaser.com/blog/lightburn-pass-through-vs-jarvis-dithering?utm_source=github&utm_medium=readme)
- [8-Bit vs. 16-Bit Depth Maps in LightBurn 3D Slice](https://www.phototolaser.com/blog/8-bit-vs-16-bit-depth-maps-lightburn-3d-slice?utm_source=github&utm_medium=readme)
