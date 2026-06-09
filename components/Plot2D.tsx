"use client";

import Plot from "react-plotly.js";
import { Point } from "@/types";

interface Props {
  points: Point[];

  slope: number;
  intercept: number;
}

export default function Plot2D({
  points,
  slope,
  intercept,
}: Props) {

  const xValues = points.map((p) => p.x);
  const yValues = points.map((p) => p.y);

  const minX = Math.min(...xValues);
  const maxX = Math.max(...xValues);

  const lineX = [minX, maxX];

  const lineY = [
    slope * minX + intercept,
    slope * maxX + intercept,
  ];

  return (
    <Plot
      data={[
        {
          x: xValues,
          y: yValues,
          mode: "markers",
          type: "scatter",
          name: "Data",
        },

        {
          x: lineX,
          y: lineY,
          mode: "lines",
          type: "scatter",
          name: "Regression Line",
        },
      ]}

      layout={{
        title: "Linear Regression",
        width: 900,
        height: 700,

        xaxis: {
          title: "X",
        },

        yaxis: {
          title: "Y",
        },
      }}
    />
  );
}