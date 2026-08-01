import Link from "next/link";

async function getMovements() {
  const res = await fetch(
    "http://localhost:3000/api/stock/movements",
    {
      cache: "no-store",
    }
  );

  return res.json();
}

export default async function MovementsPage() {
  const movements = await getMovements();

  return (
    <div>
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          Historique des mouvements
        </h1>

        <Link
          href="/stock/create"
          className="rounded bg-blue-600 px-5 py-3 text-white"
        >
          Nouveau mouvement
        </Link>
      </div>

      <table className="w-full border-collapse bg-white shadow">
        <thead>
          <tr className="bg-blue-600 text-white">
            <th className="p-3">Produit</th>
            <th>Type</th>
            <th>Quantité</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {movements.map((movement: any) => (
            <tr
              key={movement._id}
              className="border-b"
            >
              <td className="p-3">
                {movement.productId?.name}
              </td>

              <td>{movement.type}</td>

              <td>{movement.quantity}</td>

              <td>
                {new Date(
                  movement.createdAt
                ).toLocaleDateString()}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}