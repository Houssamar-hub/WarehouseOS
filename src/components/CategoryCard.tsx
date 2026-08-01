import Link from "next/link";

type Props = {
  category: {
    _id: string;
    name: string;
    description: string;
  };
};

export default function CategoryCard({
  category,
}: Props) {
  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <h2 className="text-xl font-bold">
        {category.name}
      </h2>

      <p className="mt-2 text-gray-600">
        {category.description}
      </p>

      <Link
        href={`/categories/edit/${category._id}`}
        className="mt-4 inline-block rounded bg-blue-600 px-4 py-2 text-white"
      >
        Modifier
      </Link>
    </div>
  );
}