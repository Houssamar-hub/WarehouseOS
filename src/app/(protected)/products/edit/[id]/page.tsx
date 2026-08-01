"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import ProductForm from "@/components/ProductForm";

export default function EditProductPage() {
  const { id } = useParams();

  const router = useRouter();

  const [product, setProduct] = useState<any>();

  useEffect(() => {
    fetch(`/api/products/${id}`)
      .then((res) => res.json())
      .then(setProduct);
  }, [id]);

  async function handleSubmit(data: any) {
    await fetch(`/api/products/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    router.push("/products");
  }

  if (!product) {
    return <p>Chargement...</p>;
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-6 text-3xl font-bold">
        Modifier un produit
      </h1>

      <ProductForm
        defaultValues={product}
        onSubmit={handleSubmit}
      />
    </div>
  );
}