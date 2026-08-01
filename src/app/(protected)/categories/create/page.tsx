"use client";

import { useRouter } from "next/navigation";
import CategoryForm from "@/components/CategoryForm";

export default function CreateCategoryPage() {
  const router = useRouter();

  async function handleSubmit(data: {
    name: string;
    description: string;
  }) {
    await fetch("/api/categories", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    router.push("/categories");
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-6 text-3xl font-bold">
        Ajouter une catégorie
      </h1>

      <CategoryForm onSubmit={handleSubmit} />
    </div>
  );
}