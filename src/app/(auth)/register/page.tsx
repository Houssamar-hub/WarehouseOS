"use client";

import Link from "next/link";
import { useState } from "react";
import { User, Mail, Lock, Warehouse } from "lucide-react";

export default function RegisterPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(form),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.message);
        return;
      }

      window.location.href = "/login";
    } catch {
      setError("Une erreur est survenue.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-lg bg-white rounded-3xl shadow-xl border border-slate-200 p-8">

        {/* Logo */}
        <div className="flex flex-col items-center mb-8">
          <div className="bg-teal-500 p-4 rounded-2xl">
            <Warehouse className="text-white" size={34} />
          </div>

          <h1 className="text-3xl font-bold mt-5 text-slate-900">
            Create Account
          </h1>

          <p className="text-slate-500 mt-2">
            Join WarehouseOS
          </p>
        </div>

        {error && (
          <div className="bg-red-100 text-red-600 rounded-xl p-3 mb-5">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Name */}
          <Input
            icon={<User size={20} />}
            placeholder="Full Name"
            value={form.name}
            onChange={(v) => setForm({ ...form, name: v })}
          />

          {/* Email */}
          <Input
            icon={<Mail size={20} />}
            placeholder="Email"
            type="email"
            value={form.email}
            onChange={(v) => setForm({ ...form, email: v })}
          />

          {/* Password */}
          <Input
            icon={<Lock size={20} />}
            placeholder="Password"
            type="password"
            value={form.password}
            onChange={(v) => setForm({ ...form, password: v })}
          />

          {/* Confirm Password */}
          <Input
            icon={<Lock size={20} />}
            placeholder="Confirm Password"
            type="password"
            value={form.confirmPassword}
            onChange={(v) =>
              setForm({ ...form, confirmPassword: v })
            }
          />

          <button
            disabled={loading}
            className="w-full bg-teal-500 hover:bg-teal-600 transition text-white rounded-xl py-3 font-semibold disabled:opacity-60"
          >
            {loading ? "Creating..." : "Create Account"}
          </button>

        </form>

        <p className="text-center mt-6 text-slate-500">
          Already have an account?

          <Link
            href="/login"
            className="text-teal-600 ml-2 font-semibold hover:underline"
          >
            Login
          </Link>

        </p>

      </div>
    </div>
  );
}

function Input({
  icon,
  placeholder,
  value,
  onChange,
  type = "text",
}: {
  icon: React.ReactNode;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  type?: string;
}) {
  return (
    <div className="relative">

      <div className="absolute left-4 top-3.5 text-slate-400">
        {icon}
      </div>

      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-teal-500 outline-none"
      />

    </div>
  );
}