import { ClusterPoint } from "@/types";

function distance(
  a: ClusterPoint,
  b: ClusterPoint
) {

  return Math.sqrt(
    (a.x - b.x) ** 2 +
    (a.y - b.y) ** 2
  );
}

export function kmeans(
  points: ClusterPoint[],
  k: number,
  iterations = 10
) {

  let centroids =
    points.slice(0, k);

  for (let iter = 0;
       iter < iterations;
       iter++) {

    for (const p of points) {

      let bestCluster = 0;
      let bestDistance = Infinity;

      centroids.forEach((c, idx) => {

        const d = distance(p, c);

        if (d < bestDistance) {
          bestDistance = d;
          bestCluster = idx;
        }
      });

      p.cluster = bestCluster;
    }

    centroids = centroids.map((_, idx) => {

      const clusterPoints =
        points.filter(
          (p) => p.cluster === idx
        );

      const avgX =
        clusterPoints.reduce(
          (sum, p) => sum + p.x,
          0
        ) / clusterPoints.length;

      const avgY =
        clusterPoints.reduce(
          (sum, p) => sum + p.y,
          0
        ) / clusterPoints.length;

      return {
        x: avgX,
        y: avgY,
      };
    });
  }

  return {
    points,
    centroids,
  };
}