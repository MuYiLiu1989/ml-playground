"use client";

interface Props {
  n: number;
  setN: (v: number) => void;

  a: number;
  setA: (v: number) => void;

  b: number;
  setB: (v: number) => void;

  variance: number;
  setVariance: (v: number) => void;
}

export default function ControlPanel({
  n,
  setN,
  a,
  setA,
  b,
  setB,
  variance,
  setVariance,
}: Props) {

  return (
    <div className="space-y-6">

      <div>
        <label className="font-bold">
          Number of Points: {n}
        </label>

        <input
          type="range"
          min="10"
          max="500"
          value={n}
          onChange={(e) => setN(Number(e.target.value))}
          className="w-full"
        />
      </div>

      <div>
        <label className="font-bold">
          Slope (a): {a}
        </label>

        <input
          type="range"
          min="-50"
          max="50"
          step="0.1"
          value={a}
          onChange={(e) => setA(Number(e.target.value))}
          className="w-full"
        />
      </div>

      <div>
        <label className="font-bold">
          Intercept (b): {b}
        </label>

        <input
          type="range"
          min="-100"
          max="100"
          step="1"
          value={b}
          onChange={(e) => setB(Number(e.target.value))}
          className="w-full"
        />
      </div>

      <div>
        <label className="font-bold">
          Variance: {variance}
        </label>

        <input
          type="range"
          min="0"
          max="100"
          step="1"
          value={variance}
          onChange={(e) =>
            setVariance(Number(e.target.value))
          }
          className="w-full"
        />
      </div>

    </div>
  );
}