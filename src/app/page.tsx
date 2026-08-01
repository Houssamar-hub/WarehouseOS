import Link from "next/link";

export default function HomePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gradient-to-br from-blue-700 to-blue-900 px-6">
      <div className="max-w-2xl rounded-2xl bg-white p-10 text-center shadow-2xl">
        <h1 className="mb-4 text-5xl font-bold text-blue-700">
          WarehouseOS
        </h1>

        <p className="mb-8 text-lg text-gray-600">
          Système intelligent de gestion d'entrepôt.
          <br />
          Gérez vos utilisateurs, vos produits, votre stock et vos mouvements
          d'inventaire en toute simplicité.
        </p>

        <div className="flex flex-col justify-center gap-4 sm:flex-row">
          <Link
            href="/login"
            className="rounded-lg bg-blue-600 px-8 py-3 font-semibold text-white transition hover:bg-blue-700"
          >
            Se connecter
          </Link>

          <Link
            href="/register"
            className="rounded-lg border-2 border-blue-600 px-8 py-3 font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
          >
            Créer un compte
          </Link>
        </div>
      </div>
    </main>
  );
}