// The entrance of a stack of trays, one motion for Home (premium/turnkey-stack.ts) and the product pages (product/kit.ts,
// Accordion stack): variant B of the solutions motion prototype (altenar-solutions-motion, #b; Boris 24.12, its current curves).
// The stack enters the pinned screen spread out and whole, grows while its layers close, then travels as one object to
// its slot on the right; the heading, then the list, appear on the way. One progress over TRAVEL viewport heights of
// scroll drives it both ways: 0-.6 the layers close, .61-1 the travel. The pin holds HOLD more after that.
export const TRAVEL = 1.58, HOLD = .24;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const smooth = (x: number) => {x = clamp01(x); return x * x * (3 - 2 * x);};

/** x, y: the canvas in its slot, on the pinned screen; top, bottom, middle: its visible trays, assembled, inside it;
 *  layer: a tray's width; width, height: the pinned screen; band: the height the stack may take, from the top (the whole screen). */
export type Slot = {x: number; y: number; top: number; bottom: number; middle: number; layer: number; width: number; height: number; band?: number};

/** The canvas's transform (origin 0 0), each layer's shift inside it and its flash, the opacity of the heading and of the list. */
export function dockFrame(progress: number, count: number, slot: Slot) {
  const mid = (count - 1) / 2, compact = slot.bottom - slot.top, band = slot.band ?? slot.height;
  const closing = clamp01(progress / .6), dock = smooth((progress - .61) / .39);
  const room = band * .956;
  const open = Math.min(slot.width * .985 / slot.layer, room / (compact + (count - 1) * .121 * slot.layer));
  const closed = Math.min(slot.width * .982 / slot.layer, room / compact);
  const air = (room - open * compact) / (count - 1);
  const gaps = [0];
  for (let i = 1; i < count; i++) gaps.push(gaps[i - 1] + air * (1 - smooth((closing - Math.abs(i - count / 2) / mid * .41) / .64)));
  const assembled = 1 - gaps[count - 1] / (air * (count - 1));
  const scale = mix(mix(open, closed, assembled), 1, dock);
  const height = compact * scale + gaps[count - 1];
  const x = mix(slot.width / 2, slot.x + slot.middle, dock), y = mix(band / 2, slot.y + (slot.top + slot.bottom) / 2, dock);
  // The heading waits until the stack is clear of it.
  const clear = smooth((y - height / 2 - slot.y - slot.top) / (.2 * (slot.y + slot.top)) + 1);
  return {
    transform: `translate(${(x - slot.x - scale * slot.middle).toFixed(2)}px,${(y - height / 2 - slot.y - scale * slot.top).toFixed(2)}px) scale(${scale.toFixed(4)})`,
    shifts: gaps.map(gap => gap / scale),
    lights: gaps.map((_, i) => Math.sin(Math.PI * clamp01((closing - .54 - Math.abs(i - mid) * .091) / .18))),
    head: clamp01(clear * smooth((dock - .35) / .59) * 2.8),
    copy: clamp01(smooth((dock - .46) / .51) * 3),
  };
}
