"use client";

import { useRouter } from "next/navigation";
import ProductForm from "@/components/ProductForm";

export default function CreateProductPage() {
  const router = useRouter();

  async function handleSubmit(data: any) {
    await fetch("/api/products", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    router.push("/products");
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-6 text-3xl font-bold">
        Ajouter un produit
      </h1>

      <ProductForm onSubmit={handleSubmit} />
    </div>
  );
}