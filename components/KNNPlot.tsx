"use client";

import Plot from "react-plotly.js";
import { ClassifiedPoint }
from "@/types";

interface Props {
  points: ClassifiedPoint[];
}

export default function KNNPlot({
  points,
}: Props) {

  const class0 =
    points.filter((p) => p.label === 0);

  const class1 =
    points.filter((p) => p.label === 1);

  return (
    <Plot
      data={[
        {
          x: class0.map((p) => p.x),
          y: class0.map((p) => p.y),
          mode: "markers",
          type: "scatter",
          name: "Class 0",
        },

        {
          x: class1.map((p) => p.x),
          y: class1.map((p) => p.y),
          mode: "markers",
          type: "scatter",
          name: "Class 1",
        },
      ]}

      layout={{
        title: "KNN Classification",
        width: 900,
        height: 700,
      }}
    />
  );
}