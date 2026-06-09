"use client";

import { useEffect, useState }
from "react";

import KNNPlot
from "@/components/KNNPlot";

import {
  generateClassificationData,
}
from "@/lib/generateClassificationData";

import { ClassifiedPoint }
from "@/types";

export default function KNNPage() {

  const [k, setK] = useState(3);

  const [points, setPoints]
    = useState<ClassifiedPoint[]>([]);

  useEffect(() => {

    setPoints(
      generateClassificationData(100)
    );

  }, []);

  return (

    <main className="p-8">

      <h1 className="text-4xl font-bold mb-8">
        KNN Playground
      </h1>

      <div className="mb-6">

        <label className="font-bold">
          k = {k}
        </label>

        <input
          type="range"
          min="1"
          max="15"
          value={k}
          onChange={(e) =>
            setK(Number(e.target.value))
          }
          className="w-full"
        />

      </div>

      <KNNPlot points={points} />

    </main>
  );
}