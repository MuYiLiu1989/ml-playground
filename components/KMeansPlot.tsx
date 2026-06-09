"use client";

import Plot from "react-plotly.js";
import { ClusterPoint }
from "@/types";

interface Props {
  points: ClusterPoint[];
  centroids: ClusterPoint[];
}

export default function KMeansPlot({
  points,
  centroids,
}: Props) {

  const colors = [
    "red",
    "blue",
    "green",
    "purple",
  ];

  return (
    <Plot
      data={[
        ...colors.map((color, idx) => {

          const clusterPoints =
            points.filter(
              (p) => p.cluster === idx
            );

          return {
            x: clusterPoints.map((p) => p.x),
            y: clusterPoints.map((p) => p.y),
            mode: "markers",
            type: "scatter",
            name: `Cluster ${idx}`,
            marker: {
              color,
            },
          };
        }),

        {
          x: centroids.map((c) => c.x),
          y: centroids.map((c) => c.y),
          mode: "markers",
          type: "scatter",
          name: "Centroids",

          marker: {
            size: 18,
            symbol: "x",
          },
        },
      ]}

      layout={{
        title: "KMeans Clustering",
        width: 900,
        height: 700,
      }}
    />
  );
}