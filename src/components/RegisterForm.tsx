"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterForm() {
  const router = useRouter();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setError("");
    setSuccess("");

    const res = await fetch("/api/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });

    const data = await res.json();

    if (!res.ok) {
      setError(data.message || "Erreur");
      return;
    }

    setSuccess("Compte créé avec succès");

    setTimeout(() => {
      router.push("/login");
    }, 1500);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 bg-white p-8 rounded-xl shadow-lg"
    >
      <h1 className="text-3xl font-bold text-center">
        Inscription
      </h1>

      {error && (
        <p className="text-red-500">{error}</p>
      )}

      {success && (
        <p className="text-green-600">{success}</p>
      )}

      <input
        name="name"
        placeholder="Nom complet"
        className="w-full border rounded p-3"
        onChange={handleChange}
      />

      <input
        name="email"
        type="email"
        placeholder="Adresse email"
        className="w-full border rounded p-3"
        onChange={handleChange}
      />

      <input
        name="password"
        type="password"
        placeholder="Mot de passe"
        className="w-full border rounded p-3"
        onChange={handleChange}
      />

      <input
        name="confirmPassword"
        type="password"
        placeholder="Confirmation"
        className="w-full border rounded p-3"
        onChange={handleChange}
      />

      <button
        className="bg-blue-600 text-white w-full py-3 rounded-lg"
      >
        S'inscrire
      </button>
    </form>
  );
}