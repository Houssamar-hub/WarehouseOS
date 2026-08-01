"use client";

import { useEffect, useState } from "react";

type Product = {
  _id: string;
  name: string;
};

type Movement = {
  productId: string;
  type: "IN" | "OUT";
  quantity: number;
  note: string;
};

type Props = {
  onSubmit: (data: Movement) => Promise<void>;
};

export default function MovementForm({ onSubmit }: Props) {
  const [products, setProducts] = useState<Product[]>([]);

  const [form, setForm] = useState<Movement>({
    productId: "",
    type: "IN",
    quantity: 1,
    note: "",
  });

  useEffect(() => {
    fetch("/api/products")
      .then((res) => res.json())
      .then(setProducts);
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
        name === "quantity"
          ? Number(value)
          : value,
    });
  }

  async function handleSubmit(
    e: React.FormEvent<HTMLFormElement>
  ) {
    e.preventDefault();

    await onSubmit(form);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-5 rounded-xl bg-white p-8 shadow"
    >
      <select
        name="productId"
        value={form.productId}
        onChange={handleChange}
        className="w-full rounded border p-3"
      >
        <option value="">Produit</option>

        {products.map((product) => (
          <option
            key={product._id}
            value={product._id}
          >
            {product.name}
          </option>
        ))}
      </select>

      <select
        name="type"
        value={form.type}
        onChange={handleChange}
        className="w-full rounded border p-3"
      >
        <option value="IN">Entrée</option>
        <option value="OUT">Sortie</option>
      </select>

      <input
        type="number"
        name="quantity"
        value={form.quantity}
        onChange={handleChange}
        className="w-full rounded border p-3"
      />

      <textarea
        name="note"
        placeholder="Note"
        value={form.note}
        onChange={handleChange}
        className="w-full rounded border p-3"
      />

      <button className="w-full rounded bg-blue-600 py-3 text-white">
        Enregistrer
      </button>
    </form>
  );
}