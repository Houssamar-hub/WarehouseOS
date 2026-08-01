"use client";

import { useRouter } from "next/navigation";
import MovementForm from "@/components/MovementForm";

export default function CreateMovementPage() {
  const router = useRouter();

  async function handleSubmit(data: {
    productId: string;
    type: "IN" | "OUT";
    quantity: number;
    note: string;
  }) {
    await fetch("/api/stock/movements", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    router.push("/stock/movements");
  }

  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-6 text-3xl font-bold">
        Nouveau mouvement
      </h1>

      <MovementForm onSubmit={handleSubmit} />
    </div>
  );
}