import {
  ClassifiedPoint,
  ClusterPoint,
} from "@/types";

export function generateClassificationData(
  n: number
): ClassifiedPoint[] {

  const points: ClassifiedPoint[] = [];

  for (let i = 0; i < n; i++) {

    if (Math.random() > 0.5) {

      points.push({
        x: Math.random() * 40 + 10,
        y: Math.random() * 40 + 10,
        label: 0,
      });

    } else {

      points.push({
        x: Math.random() * 40 + 50,
        y: Math.random() * 40 + 50,
        label: 1,
      });
    }
  }

  return points;
}

export function generateClusterData(
  n: number
): ClusterPoint[] {

  const points: ClusterPoint[] = [];

  for (let i = 0; i < n; i++) {

    const group = i % 3;

    if (group === 0) {

      points.push({
        x: Math.random() * 20 + 10,
        y: Math.random() * 20 + 10,
      });

    } else if (group === 1) {

      points.push({
        x: Math.random() * 20 + 50,
        y: Math.random() * 20 + 20,
      });

    } else {

      points.push({
        x: Math.random() * 20 + 30,
        y: Math.random() * 20 + 60,
      });
    }
  }

  return points;
}