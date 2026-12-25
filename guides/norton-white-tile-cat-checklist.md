# Norton White Tile (NWT) Cat Portrait Photo Prep Checklist

A repeatable shop checklist for getting permanent, jet-black, high-detail pet portraits on glazed ceramic tiles using the **Norton White Tile (TiO₂)** method with a 5W–20W diode laser.

![Norton White Tile Cat Portrait Before and After](../assets/cat-white-tile-ba.png)

> Preview your exact tile size (100×100 mm or 152×152 mm), Jarvis dithering dots, and gamma lift locally in your browser with zero uploads:
> - **[Norton White Tile Photo Prep Tool](https://www.phototolaser.com/tools/norton-white-tile?utm_source=github&utm_medium=readme)**
> - **[Full Norton White Tile Prep Guide](https://www.phototolaser.com/blog/norton-white-tile-laser-photo-prep?utm_source=github&utm_medium=readme)**

---

## 1. Why Cat & Pet Portraits Fail on White Tile

Unlike wood, glazed tile has **no gentle brown midtone**—each laser dot either fuses TiO₂ into crisp black glaze or leaves pure white ceramic. Two common mistakes ruin fur detail:

1. **Pushing 400–600 DPI on a 0.08 mm diode spot**: Adjacent TiO₂ dots overlap into solid black blobs, turning tabby stripes and dark fur into muddy patches.
2. **Skipping gamma lift before dithering**: Standard photo midtones are too dense for binary TiO₂ fusion, causing shadows under the chin and ears to crush completely.

---

## 2. Step-by-Step Prep & LightBurn Settings

1. **Coat & dry evenly**: Clean glazed tile with isopropyl alcohol, apply 1 light even coat of Rust-Oleum 2X Flat White (or TiO₂/ethanol mix), and let cure completely.
2. **Lock physical tile size BEFORE dithering**: Set exact millimeter output (e.g., `100 × 100 mm` for 4×4" tile or `150 × 150 mm` for 6×6").
3. **Boost midtones & fine edge micro-contrast**:
   - **Invert**: **OFF** (TiO₂ marks dark black on white glaze)
   - **Gamma**: `1.20 – 1.35` (opens up dark tabby fur & preserves white whiskers)
   - **Unsharp Mask / Clarity**: Light pass to keep eye catchlights crisp
4. **Dither with Jarvis at 318 DPI (`0.080 mm` interval)**: Jarvis distributes error cleanly across delicate fur without harsh worm artifacts.
5. **Turn ON `Pass-Through` in LightBurn**: Never let LightBurn resample a pre-dithered PNG/BMP.
6. **Baseline Diode Starting Point (10W Diode)**:
   - Speed: `1,000 – 1,200 mm/min`
   - Power: `70 – 85%` (single pass)
   - Always run a **25 × 25 mm eye-crop test** on a spare tile corner first, then wash off remaining paint with acetone/paint thinner.

---

## 3. Related References

- [Pet Portrait Laser Engraving Photo Prep Guide](https://www.phototolaser.com/blog/pet-portrait-laser-engraving-photo-prep-guide?utm_source=github&utm_medium=readme)
- [Best DPI for Diode, CO₂ & Fiber Laser Photo Engraving](https://www.phototolaser.com/blog/best-dpi-diode-co2-fiber-laser-photo-engraving?utm_source=github&utm_medium=readme)
- [LightBurn Pass-Through vs. Jarvis Dithering](https://www.phototolaser.com/blog/lightburn-pass-through-vs-jarvis-dithering?utm_source=github&utm_medium=readme)
