import { describe, expect, it } from "vitest";
import { labelBox, placePins, STEM, type Box, type Pin } from "@/components/foundry/pins";

const stage = { w: 1366, h: 631 };
const pin = (id: string, x: number, y: number, w = 150, h = 48): Pin => ({ id, x, y, w, h });
const hit = (a: Box, b: Box) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
const boxes = (pins: Pin[], covers: Box[] = []) => {
  const at = placePins(pins, stage, covers);
  return pins.flatMap((p) => (at.get(p.id) ? [labelBox(p, at.get(p.id)!)] : []));
};

describe("labels in the 3D view", () => {
  it("leaves a label with room where it was", () => {
    expect(placePins([pin("a", 300, 300)], stage, []).get("a")).toEqual({ stem: STEM, left: false });
  });
  it("keeps two close machines readable", () => {
    const [a, b] = boxes([pin("furnace", 600, 200), pin("meter", 480, 215, 190)]);
    expect(b).toBeDefined();
    expect(hit(a, b)).toBe(false);
  });
  it("lowers a label that would slide under the buttons", () => {
    const bar = { x: 700, y: 24, w: 638, h: 44 };
    const [a] = boxes([pin("board", 900, 130)], [bar]);
    expect(a.y).toBeGreaterThanOrEqual(68);
  });
  it("rests a label on its machine when the window is short", () => {
    const bar = { x: 700, y: 24, w: 638, h: 44 };
    const [a] = boxes([pin("board", 900, 122)], [bar]);
    expect(a.y).toBeGreaterThanOrEqual(68);
  });
  it("turns a label round at the right edge", () => {
    expect(placePins([pin("scrap", 1300, 300)], stage, []).get("scrap")!.left).toBe(true);
  });
  it("drops the label of a machine that is itself behind a sheet", () => {
    expect(placePins([pin("meter", 200, 200)], stage, [{ x: 28, y: 24, w: 410, h: 280 }]).get("meter")).toBeNull();
  });
  it("drops a label rather than cover another", () => {
    const crowd = Array.from({ length: 12 }, (_, i) => pin(`p${i}`, 600 + i, 120, 200));
    const b = boxes(crowd);
    expect(b.length).toBeGreaterThan(0);
    for (let i = 0; i < b.length; i++) for (let j = i + 1; j < b.length; j++) expect(hit(b[i], b[j])).toBe(false);
  });
  it("ignores labels the phone layout does not show", () => {
    expect(placePins([pin("board", 300, 300, 0, 0)], stage, []).get("board")).toBeNull();
  });
});
