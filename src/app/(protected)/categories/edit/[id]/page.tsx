"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import CategoryForm from "@/components/CategoryForm";

type Category = {
  name: string;
  description: string;
};

export default function EditCategoryPage() {
  const { id } = useParams();

  const router = useRouter();

  const [category, setCategory] =
    useState<Category>();

  useEffect(() => {
    fetch(`/api/categories/${id}`)
      .then((res) => res.json())
      .then(setCategory);
  }, [id]);

  async function handleSubmit(data: Category) {
    await fetch(`/api/categories/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    router.push("/categories");
  }

  if (!category) {
    return <p>Chargement...</p>;
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-6 text-3xl font-bold">
        Modifier une catégorie
      </h1>

      <CategoryForm
        defaultValues={category}
        onSubmit={handleSubmit}
      />
    </div>
  );
}