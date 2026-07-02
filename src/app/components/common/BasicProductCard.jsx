import Image from "next/image";

export default function FreshProduceCard({ item }) {
  return (
    <article className="overflow-hidden rounded-lg border border-gray-100 bg-white shadow-lg shadow-gray-100">

      <div className="relative h-60 w-full">
        <img
          src={item.image}
          alt={item.name}
          className="h-60 w-full object-cover"
        />
      </div>

      <div className="p-4">
        <h3 className={`text-lg font-bold ${item.accent}`}>
          {item.name}
        </h3>

        <p className="mt-2 text-sm font-semibold text-gray-700">
          {item.price}
        </p>

        <button className="mt-5 w-full rounded-md bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-emerald-700">
          Add to Cart
        </button>
      </div>

    </article>
  );
}