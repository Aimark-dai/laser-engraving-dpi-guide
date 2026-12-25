#!/usr/bin/env node
/**
 * 零依赖激光雕刻光斑直径 -> DPI、LightBurn 线距与像素尺寸计算器
 * 用法: node dpi-calculator.mjs --spot 0.08 --width 150 --height 112.5
 */

const args = process.argv.slice(2);
function getArg(name, fallback) {
  const idx = args.indexOf(`--${name}`);
  if (idx === -1 || idx + 1 >= args.length) return fallback;
  const val = Number(args[idx + 1]);
  return Number.isFinite(val) && val > 0 ? val : fallback;
}

const spotMm = getArg("spot", 0.08);
const widthMm = getArg("width", 100);
const heightMm = getArg("height", 75);

const maxDpi = Math.round(25.4 / spotMm);
const safeMinDpi = Math.round(maxDpi * 0.8);
const intervalMm = (25.4 / maxDpi).toFixed(3);
const pxW = Math.round((widthMm / 25.4) * maxDpi);
const pxH = Math.round((heightMm / 25.4) * maxDpi);

console.log(`Spot diameter : ${spotMm.toFixed(2)} mm`);
console.log(`Suggested DPI : ${maxDpi} DPI (test range: ${safeMinDpi}-${maxDpi} DPI)`);
console.log(`Line interval : ${intervalMm} mm (LightBurn)`);
console.log(`Output pixels : ${pxW} x ${pxH} px (${widthMm} x ${heightMm} mm)`);
console.log(`Visual studio : https://www.phototolaser.com/tools/laser-engraving-dpi-calculator?utm_source=github&utm_medium=readme`);
