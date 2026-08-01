"use client";

import Link from "next/link";
import { signIn } from "next-auth/react";
import { useState } from "react";
import { Warehouse, Mail, Lock } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    const res = await signIn("credentials", {
      email,
      password,
      redirect: false,
    });

    if (res?.error) {
      setError("Email ou mot de passe incorrect.");
      return;
    }

    window.location.href = "/dashboard";
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-slate-200 p-8">

        {/* Logo */}

        <div className="flex flex-col items-center mb-8">
          <div className="bg-teal-500 p-4 rounded-2xl">
            <Warehouse className="text-white" size={34} />
          </div>

          <h1 className="text-3xl font-bold mt-5 text-slate-900">
            WarehouseOS
          </h1>

          <p className="text-slate-500 mt-2 text-center">
            Sign in to continue
          </p>
        </div>

        {/* Error */}

        {error && (
          <div className="bg-red-100 text-red-600 rounded-xl p-3 mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email */}

          <div>

            <label className="text-sm font-medium text-slate-700">
              Email
            </label>

            <div className="mt-2 relative">
              <Mail
                className="absolute left-4 top-3.5 text-slate-400"
                size={20}
              />

              <input
                type="email"
                placeholder="john@gmail.com"
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-300 outline-none focus:ring-2 focus:ring-teal-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          {/* Password */}

          <div>

            <label className="text-sm font-medium text-slate-700">
              Password
            </label>

            <div className="mt-2 relative">
              <Lock
                className="absolute left-4 top-3.5 text-slate-400"
                size={20}
              />

              <input
                type="password"
                placeholder="********"
                className="w-full pl-12 pr-4 py-3 rounded-xl border border-slate-300 outline-none focus:ring-2 focus:ring-teal-500"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

          </div>

          {/* Button */}

          <button
            className="w-full bg-teal-500 hover:bg-teal-600 text-white py-3 rounded-xl font-semibold transition-all"
          >
            Sign In
          </button>

        </form>

        <p className="text-center text-slate-500 mt-7">

          Don't have an account?

          <Link
            href="/register"
            className="text-teal-600 font-semibold ml-2 hover:underline"
          >
            Register
          </Link>

        </p>

      </div>
    </div>
  );
}