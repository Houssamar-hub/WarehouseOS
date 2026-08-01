"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Category = {
  _id: string;
  name: string;
};

type Product = {
  name: string;
  sku: string;
  description: string;
  category: string;
  price: number;
  quantity: number;
};

type Props = {
  defaultValues?: Product;
  onSubmit: (data: Product) => Promise<void>;
};

export default function ProductForm({
  defaultValues,
  onSubmit,
}: Props) {
  const router = useRouter();

  const [categories, setCategories] = useState<Category[]>([]);

  const [form, setForm] = useState<Product>(
    defaultValues || {
      name: "",
      sku: "",
      description: "",
      category: "",
      price: 0,
      quantity: 0,
    }
  );

  useEffect(() => {
    fetch("/api/categories")
      .then((res) => res.json())
      .then(setCategories);
  }, []);

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]:
        name === "price" || name === "quantity"
          ? Number(value)
          : value,
    });
  }

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    await onSubmit(form);

    router.push("/products");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-xl bg-white p-8 shadow"
    >
      <input
        name="name"
        placeholder="Nom"
        value={form.name}
        onChange={handleChange}
        className="w-full rounded border p-3"
      />

      <input
        name="sku"
        placeholder="SKU"
        value={form.sku}
        onChange={handleChange}
        className="w-full rounded border p-3"
      />

      <textarea
        name="description"
        placeholder="Description"
        value={form.description}
        onChange={handleChange}
        className="w-full rounded border p-3"
      />

      <select
        name="category"
        value={form.category}
        onChange={handleChange}
        className="w-full rounded border p-3"
      >
        <option value="">Choisir une catégorie</option>

        {categories.map((category) => (
          <option
            key={category._id}
            value={category._id}
          >
            {category.name}
          </option>
        ))}
      </select>

      <input
        type="number"
        name="price"
        placeholder="Prix"
        value={form.price}
        onChange={handleChange}
        className="w-full rounded border p-3"
      />

      <input
        type="number"
        name="quantity"
        placeholder="Quantité"
        value={form.quantity}
        onChange={handleChange}
        className="w-full rounded border p-3"
      />

      <button className="w-full rounded bg-blue-600 py-3 text-white">
        Enregistrer
      </button>
    </form>
  );
}