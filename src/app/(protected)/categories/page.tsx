import Link from "next/link";
import CategoryCard from "@/components/CategoryCard";

async function getCategories() {
  const res = await fetch(
    "http://localhost:3000/api/categories",
    {
      cache: "no-store",
    }
  );

  return res.json();
}

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          Catégories
        </h1>

        <Link
          href="/categories/create"
          className="rounded bg-blue-600 px-5 py-3 text-white"
        >
          Ajouter
        </Link>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {categories.map((category: any) => (
          <CategoryCard
            key={category._id}
            category={category}
          />
        ))}
      </div>
    </div>
  );
}