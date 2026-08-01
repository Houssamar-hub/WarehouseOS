"use client";

import { Bell, Search, LogOut } from "lucide-react";
import { signOut, useSession } from "next-auth/react";

export default function Header() {
  const { data: session } = useSession();

  return (
    <header className="h-20 bg-white border-b border-slate-200 flex items-center justify-between px-8">

      {/* Search */}

      <div className="relative w-96 hidden lg:block">

        <Search
          size={20}
          className="absolute left-4 top-3.5 text-slate-400"
        />

        <input
          placeholder="Search..."
          className="
            w-full
            rounded-xl
            border
            border-slate-300
            py-3
            pl-12
            pr-4
            outline-none
            focus:ring-4
            focus:ring-blue-100
          "
        />

      </div>

      {/* Right */}

      <div className="flex items-center gap-6">

        <button className="relative">

          <Bell className="text-slate-600" />

          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />

        </button>

        <div className="text-right">

          <h3 className="font-semibold text-slate-800">
            {session?.user?.name}
          </h3>

          <p className="text-sm text-slate-500">
            {session?.user?.email}
          </p>

        </div>

        <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex items-center justify-center text-lg font-bold">
          {session?.user?.name?.charAt(0).toUpperCase()}
        </div>

        <button
          onClick={() => signOut()}
          className="
            bg-red-500
            hover:bg-red-600
            text-white
            p-3
            rounded-xl
            transition
          "
        >
          <LogOut size={18} />
        </button>

      </div>

    </header>
  );
}