import { ClassifiedPoint } from "@/types";

function distance(
  x1: number,
  y1: number,
  x2: number,
  y2: number
) {
  return Math.sqrt(
    (x1 - x2) ** 2 +
    (y1 - y2) ** 2
  );
}

export function knnPredict(
  points: ClassifiedPoint[],
  x: number,
  y: number,
  k: number
) {

  const distances = points.map((p) => ({
    label: p.label,
    dist: distance(x, y, p.x, p.y),
  }));

  distances.sort((a, b) => a.dist - b.dist);

  const nearest = distances.slice(0, k);

  let votes0 = 0;
  let votes1 = 0;

  for (const n of nearest) {

    if (n.label === 0) votes0++;
    else votes1++;
  }

  return votes1 > votes0 ? 1 : 0;
}