"use client";

import { useEffect, useState } from "react";

import ControlPanel from "@/components/ControlPanel";
import Plot2D from "@/components/Plot2D";

import { generateLinearData }
from "@/lib/generateData";

import { linearRegression }
from "@/lib/linearRegression";

import { Point } from "@/types";

export default function HomePage() {

  const [n, setN] = useState(100);

  const [a, setA] = useState(3);

  const [b, setB] = useState(10);

  const [variance, setVariance]
    = useState(20);

  const [points, setPoints]
    = useState<Point[]>([]);

  const [regression, setRegression]
    = useState({
      slope: 0,
      intercept: 0,
    });

  useEffect(() => {

    const generated =
      generateLinearData(
        n,
        a,
        b,
        variance
      );

    setPoints(generated);

    const result =
      linearRegression(generated);

    setRegression(result);

  }, [n, a, b, variance]);

  return (

    <main className="p-8">

      <h1 className="text-4xl font-bold mb-8">
        Machine Learning Playground
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

        <div className="bg-white p-6 rounded-xl shadow">

          <ControlPanel
            n={n}
            setN={setN}

            a={a}
            setA={setA}

            b={b}
            setB={setB}

            variance={variance}
            setVariance={setVariance}
          />

        </div>

        <div className="lg:col-span-3 bg-white p-6 rounded-xl shadow">

          <Plot2D
            points={points}
            slope={regression.slope}
            intercept={regression.intercept}
          />

        </div>

      </div>

    </main>
  );
}