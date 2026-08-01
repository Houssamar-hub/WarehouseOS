"use client";

import { useState } from "react";

type Category = {
  name: string;
  description: string;
};

type Props = {
  defaultValues?: Category;
  onSubmit: (data: Category) => Promise<void>;
};

export default function CategoryForm({
  defaultValues,
  onSubmit,
}: Props) {
  const [form, setForm] = useState<Category>(
    defaultValues || {
      name: "",
      description: "",
    }
  );

  function handleChange(
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement
    >
  ) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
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
      <input
        name="name"
        placeholder="Nom"
        value={form.name}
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

      <button className="w-full rounded bg-blue-600 py-3 text-white">
        Enregistrer
      </button>
    </form>
  );
}