import Link from "next/link";
import FreshProduceCard from "../components/common/BasicProductCard";

const featuredItems = [
    {
        name: "Farm Fresh Eggs",
        price: "$3.99 / dozen",
        image:
            "https://images.unsplash.com/photo-1506976785307-8732e854ad03?w=700&auto=format&fit=crop&q=80",
        accent: "text-amber-600",
    },
    {
        name: "Organic Milk",
        price: "$2.99 / litre",
        image:
            "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=700&auto=format&fit=crop&q=80",
        accent: "text-blue-600",
    },
    {
        name: "Cheddar Cheese",
        price: "$5.49 / pack",
        image:
            "https://images.unsplash.com/photo-1486297678162-eb2a19b0a32d?w=700&auto=format&fit=crop&q=80",
        accent: "text-yellow-600",
    },
    {
        name: "Greek Yogurt",
        price: "$4.29 / tub",
        image:
            "https://images.unsplash.com/photo-1571212515416-fef01fc43637?w=700&auto=format&fit=crop&q=80",
        accent: "text-purple-600",
    },
];

const highlights = [
    "Farm fresh eggs daily",
    "Premium dairy quality",
    "Fast doorstep delivery",
];


const DairyEggsProducts = () => {
    return (
        <main className="bg-white">
            <section className="relative overflow-hidden bg-emerald-950 text-white">
                <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-cover bg-center opacity-35"
                    style={{
                        backgroundImage:
                            "url('https://images.unsplash.com/photo-1550583724-b2692b85b150?w=1600&auto=format&fit=crop&q=80')",
                    }}
                />

                <div className="relative mx-auto max-w-7xl px-6 py-20 sm:py-24 lg:px-8">
                    <div className="max-w-2xl">
                        <p className="text-sm font-semibold uppercase tracking-widest text-emerald-200">
                            Dairy & Eggs
                        </p>

                        <h1 className="mt-4 text-4xl font-bold leading-tight sm:text-6xl">
                            Fresh Dairy & Farm Eggs
                        </h1>

                        <p className="mt-6 text-lg leading-8 text-emerald-50">
                            Stock your kitchen with fresh milk, creamy butter, wholesome cheese,
                            yogurt, and farm-fresh eggs delivered straight to your doorstep.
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
                            Customer Favorites
                        </p>

                        <h2 className="mt-2 text-3xl font-bold text-gray-950">
                            Fresh Dairy Essentials
                        </h2>

                        <p className="max-w-xl text-gray-600">
                            Discover premium dairy products and farm-fresh eggs carefully selected
                            to bring quality, nutrition, and freshness to every meal.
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

export default DairyEggsProducts;
