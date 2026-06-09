import Link from "next/link";

export default function Home() {

  return (

    <main className="p-10">

      <h1 className="text-5xl font-bold mb-10">
        ML Playground
      </h1>

      <div className="grid grid-cols-3 gap-6">

        <Link href="/linear-regression">
          <div className="p-6 bg-white rounded-xl shadow">
            Linear Regression
          </div>
        </Link>

        <Link href="/knn">
          <div className="p-6 bg-white rounded-xl shadow">
            KNN
          </div>
        </Link>

        <Link href="/kmeans">
          <div className="p-6 bg-white rounded-xl shadow">
            KMeans
          </div>
        </Link>

      </div>

    </main>
  );
}