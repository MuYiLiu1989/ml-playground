import { Point } from "@/types";

function gaussianRandom(mean = 0, stdev = 1) {
  const u = 1 - Math.random();
  const v = Math.random();

  const z = Math.sqrt(-2.0 * Math.log(u))
    * Math.cos(2.0 * Math.PI * v);

  return z * stdev + mean;
}

export function generateLinearData(
  n: number,
  a: number,
  b: number,
  variance: number
): Point[] {

  const points: Point[] = [];

  for (let i = 0; i < n; i++) {

    const x = Math.random() * 200 - 100;

    const noise = gaussianRandom(0, variance);

    const y = a * x + b + noise;

    points.push({ x, y });
  }

  return points;
}