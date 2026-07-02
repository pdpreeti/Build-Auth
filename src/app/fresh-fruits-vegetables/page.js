import Link from "next/link";
import FreshProduceCard from "../components/common/BasicProductCard";

const featuredItems = [
  {
    name: "Organic Apples",
    price: "$4.99 / kg",
    image:
      "https://images.unsplash.com/photo-1560806887-1e4cd0b6cbd6?w=700&auto=format&fit=crop&q=80",
    accent: "text-red-600",
  },
  {
    name: "Green Broccoli",
    price: "$2.49 / bunch",
    image:
      "https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=700&auto=format&fit=crop&q=80",
    accent: "text-emerald-700",
  },
  {
    name: "Sweet Oranges",
    price: "$3.99 / kg",
    image:
      "https://images.unsplash.com/photo-1582979512210-99b6a53386f9?w=700&auto=format&fit=crop&q=80",
    accent: "text-orange-600",
  },
  {
    name: "Fresh Tomatoes",
    price: "$2.99 / kg",
    image:
      "https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=700&auto=format&fit=crop&q=80",
    accent: "text-rose-600",
  },
];

const highlights = ["Handpicked daily", "Farm fresh quality", "Fast doorstep delivery"];

export default function FreshFruitsVegetablesPage() {
  return (
    <main className="bg-white">
      <section className="relative overflow-hidden bg-emerald-950 text-white">
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{
            backgroundImage:
              "url(https://images.unsplash.com/photo-1542838132-92c53300491e?w=1600&auto=format&fit=crop&q=80)",
          }}
        />

        <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-24 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold uppercase tracking-widest text-emerald-200">
              Fresh Produce
            </p>
            <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-6xl">
              Fresh Fruits & Vegetables
            </h1>
            <p className="mt-6 text-lg leading-8 text-emerald-50">
              Bring home crisp greens, juicy fruits, and seasonal vegetables
              selected for everyday freshness.
            </p>
            <Link
              href="/"
              className="mt-8 inline-flex rounded-md bg-white px-6 py-3 text-base font-semibold text-emerald-800 transition hover:bg-emerald-100"
            >
              Back to home
            </Link>
          </div>
        </div>

      </section>

      <section className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
        <div className="grid gap-4 sm:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item}
              className="rounded-lg border border-emerald-100 bg-emerald-50 p-5 text-center text-base font-semibold text-emerald-900"
            >
              {item}
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-16 lg:px-8">
        <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-widest text-emerald-700">
              Popular picks
            </p>
            <h2 className="mt-2 text-3xl font-bold text-gray-950">
              Best for your basket
            </h2>
          </div>
          <div>
            <p className="max-w-xl text-gray-600">
              Choose from colorful fruits and vegetables packed with flavor,
              nutrition, and freshness.
            </p>
          </div>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredItems.map((item) => (
            <FreshProduceCard key={item.name} item={item} />
          ))}
        </div>
      </section>
    </main>
  )
}