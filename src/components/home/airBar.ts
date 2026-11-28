import { gradients } from '../../theme';

/**
 * Air quality bar geometry (Figma Air Quality Card 1284:1087 · bar frame 32 high): line 7 and glow 13 (blurred, 45 %),
 * both inset 6 from each end so the glow fades out instead of being cut · white knob 12 with a halo in the bar colour.
 * lineY = centre of the line. `bleed` = room the Skia canvas takes past each side of the bar for the blur and halo.
 */
export const AIR_BAR = { height: 32, lineY: 16, line: 7, glow: 13, knob: 6, halo: 9, inset: 6, bleed: 16 } as const;

/** Knob centre (in bar coordinates) for a 0–1 position — from one end of the line to the other. */
export const knobX = (width: number, p: number) => AIR_BAR.inset + Math.max(0, width - AIR_BAR.inset * 2) * Math.max(0, Math.min(1, p));

const STOPS = gradients['Gradient/Air quality'];
const rgb = (hex: string) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

/** The bar's colour at 0–1 (for the knob's halo). */
export function airColorAt(p: number) {
  const x = Math.max(0, Math.min(1, p));
  const i = Math.max(0, STOPS.findIndex((s) => s.offset >= x) - 1);
  const a = STOPS[i];
  const b = STOPS[Math.min(STOPS.length - 1, i + 1)];
  const t = b.offset === a.offset ? 0 : (x - a.offset) / (b.offset - a.offset);
  const [r, g, bl] = rgb(a.color).map((v, k) => Math.round(v + (rgb(b.color)[k] - v) * t));
  return `rgb(${r}, ${g}, ${bl})`;
}
