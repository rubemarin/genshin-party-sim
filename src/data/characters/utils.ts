import type { ElementType } from "../../types/sim";

export function countElements(
  els: ElementType[] | undefined,
  target: ElementType[],
): number {
  if (!els) return 0;
  return els.filter((e) => target.includes(e)).length;
}
