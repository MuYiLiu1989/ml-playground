import { Point } from "@/types";

export function linearRegression(points: Point[]) {

  const n = points.length;

  let sumX = 0;
  let sumY = 0;
  let sumXY = 0;
  let sumXX = 0;

  for (const p of points) {
    sumX += p.x;
    sumY += p.y;
    sumXY += p.x * p.y;
    sumXX += p.x * p.x;
  }

  const slope =
    (n * sumXY - sumX * sumY) /
    (n * sumXX - sumX * sumX);

  const intercept =
    (sumY - slope * sumX) / n;

  return {
    slope,
    intercept,
  };
}