# Fiber Laser 3D Relief Brass Coin Checklist (True 16-Bit Depth Maps)

A workshop checklist for deep 3D brass, copper, and aluminum challenge coin engraving using **LightBurn 3D Slice** on a 20W–100W fiber / MOPA laser (including xTool F1 Ultra, Cloudray, OMTech Fiber, and JPT MOPA setups).

![Fiber Laser Brass Coin 16-Bit Depth Map Comparison](../assets/lion-3d-coin-ba.png)

> Generate true 16-bit grayscale PNG depth maps (up to 65,535 height levels, zero 8-bit contour rings) directly in your browser:
> - **[LightBurn 3D Depth Map Generator](https://www.phototolaser.com/tools/lightburn-3d-depth-map?utm_source=github&utm_medium=readme)**
> - **[8-Bit vs. 16-Bit Depth Maps Explained](https://www.phototolaser.com/blog/8-bit-vs-16-bit-depth-maps-lightburn-3d-slice?utm_source=github&utm_medium=readme)**
> - **[xTool F1 Ultra 3D Relief Prep](https://www.phototolaser.com/tools/xtool-f1-ultra-3d-relief?utm_source=github&utm_medium=readme)**

---

## 1. Why 8-Bit Depth Maps Leave Contour Rings on Brass Coins

An 8-bit PNG only has **256 brightness levels** (`0–255`). When LightBurn's **3D Sliced** mode splits a brass coin across `128–256` passes, smooth sculptural gradients (like a lion's nose bridge, brow, or mane curves) quantize into visible topographic "stair steps."

A true **16-bit single-channel grayscale PNG** stores **65,535 elevation levels**, giving each slice smooth micro-transitions so your brass coin finishes like a struck die rather than a terraced contour map.

---

## 2. Pre-Flight Checklist for 40 mm Brass Coin Blanks

1. **Start with a clean high-contrast front-lit subject**: Avoid deep directional cast shadows—depth estimators can misread harsh dark shadows as recessed holes.
2. **Export a true 16-bit grayscale PNG** (`1080 × 1080 px` or higher for a 40 mm coin; white = highest relief, black = deepest background).
3. **Import into LightBurn and select Image Mode → `3D Sliced`**:
   - **DPI / Line Interval**: `508 – 635 DPI` (`0.040 – 0.050 mm` interval for a 0.03–0.05 mm fiber spot)
   - **Number of Passes**: `128 – 256` depending on desired depth (`1.0 – 1.8 mm` on 3 mm brass blank)
   - **Angle Increment**: `15° – 45°` per pass to prevent directional hatching lines
   - **Pass-Through**: **OFF** (3D Sliced mode requires LightBurn to read raw grayscale elevation values)
4. **Run Cleaning Passes Every 15–25 Slices**:
   - Use a fast, lower-power high-frequency cleaning pass (e.g., `2000–3000 mm/s`, `25–35%` power, `80–200 kHz` on MOPA) to clear brass slag/oxide before it hardens into the relief.
5. **Post-Finish**: Brass brush + fine polishing compound or Renaissance Wax brings out crisp metallic contrast across the lion mane highlights.

---

## 3. Free Sample Pack & Calculator

- Download our verified 54,508-level 16-bit lion coin depth map test pack from the [GitHub Releases page](https://github.com/Aimark-dai/laser-engraving-dpi-guide/releases/tag/v1.0-16bit-relief-pack).
- Calculate exact DPI & line interval for your lens spot size with the **[Laser Engraving DPI Calculator](https://www.phototolaser.com/tools/laser-engraving-dpi-calculator?utm_source=github&utm_medium=readme)**.
