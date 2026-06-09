"use client";

import { useEffect, useState }
from "react";

import KMeansPlot
from "@/components/KMeansPlot";

import {
  generateClusterData,
}
from "@/lib/generateClassificationData";

import { kmeans }
from "@/lib/kmeans";

import { ClusterPoint }
from "@/types";

export default function KMeansPage() {

  const [k, setK] = useState(3);

  const [points, setPoints]
    = useState<ClusterPoint[]>([]);

  const [centroids, setCentroids]
    = useState<ClusterPoint[]>([]);

  useEffect(() => {

    const generated =
      generateClusterData(120);

    const result =
      kmeans(generated, k);

    setPoints(result.points);

    setCentroids(result.centroids);

  }, [k]);

  return (

    <main className="p-8">

      <h1 className="text-4xl font-bold mb-8">
        KMeans Playground
      </h1>

      <div className="mb-6">

        <label className="font-bold">
          Clusters = {k}
        </label>

        <input
          type="range"
          min="2"
          max="6"
          value={k}
          onChange={(e) =>
            setK(Number(e.target.value))
          }
          className="w-full"
        />

      </div>

      <KMeansPlot
        points={points}
        centroids={centroids}
      />

    </main>
  );
}