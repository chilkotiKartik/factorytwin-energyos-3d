/** Where the labels of the 3D view go, so that none covers another or slides under a sheet. In pixels of the stage. */

export interface Box {
  x: number;
  y: number;
  w: number;
  h: number;
}
/** A point on a machine, and the size of its label. */
export interface Pin extends Box {
  id: string;
}
/** The line from the machine up to its label, and whether the label reads to the left of that line. */
export interface Place {
  stem: number;
  left: boolean;
}

export const STEM = 26;
const TALLEST = 118;
/** Below zero the label rests on the top edge of its own machine. */
const LOWEST = -14;
const GAP = 6;
/** Turning a label round is a bigger change than moving it a little. */
const TURN = 30;

const choices: Place[] = [];
for (let stem = LOWEST; stem <= TALLEST; stem += 4) choices.push({ stem, left: false }, { stem, left: true });
const cost = (c: Place) => Math.abs(c.stem - STEM) + (c.left ? TURN : 0);
choices.sort((a, b) => cost(a) - cost(b));

export const labelBox = (p: Pin, at: Place): Box => ({ x: at.left ? p.x - p.w : p.x, y: p.y - at.stem - p.h, w: p.w, h: p.h });

const touch = (a: Box, b: Box, gap: number) => a.x < b.x + b.w + gap && b.x < a.x + a.w + gap && a.y < b.y + b.h + gap && b.y < a.y + a.h + gap;

/** Earlier pins choose first. Null means there is no clear spot: the same place is always a button above the view. */
export function placePins(pins: Pin[], stage: { w: number; h: number }, covers: Box[]): Map<string, Place | null> {
  const out = new Map<string, Place | null>();
  const taken: Box[] = [];
  for (const p of pins) {
    const lost = !p.w || covers.some((c) => touch({ x: p.x, y: p.y, w: 0, h: 0 }, c, 0));
    const at = lost
      ? undefined
      : choices.find((c) => {
          const b = labelBox(p, c);
          return b.x >= 0 && b.y >= 0 && b.x + b.w <= stage.w && b.y + b.h <= stage.h && !covers.some((o) => touch(b, o, GAP)) && !taken.some((o) => touch(b, o, GAP));
        });
    if (at) taken.push(labelBox(p, at));
    out.set(p.id, at ?? null);
  }
  return out;
}
