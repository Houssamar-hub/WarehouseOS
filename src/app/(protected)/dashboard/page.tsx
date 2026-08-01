import DashboardCard from "@/components/DashboardCard";
import { connectDB } from "@/lib/mongodb";
import Product from "@/models/Product";
import Category from "@/models/Category";
import StockMovement from "@/models/StockMovement";

export default async function DashboardPage() {
  await connectDB();

  const totalProducts = await Product.countDocuments({
    isArchived: false,
  });

  const totalCategories = await Category.countDocuments({
    isArchived: false,
  });

  const lowStock = await Product.countDocuments({
    quantity: { $lte: 5 },
    isArchived: false,
  });

  const recentMovements = await StockMovement.find()
    .populate("productId")
    .sort({
      createdAt: -1,
    })
    .limit(5);

  return (
    <div className="space-y-8">
      <h1 className="text-4xl font-bold">
        Dashboard
      </h1>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
        <DashboardCard
          title="Produits"
          value={totalProducts}
        />

        <DashboardCard
          title="Catégories"
          value={totalCategories}
        />

        <DashboardCard
          title="Stock faible"
          value={lowStock}
        />

        <DashboardCard
          title="Mouvements"
          value={recentMovements.length}
        />
      </div>

      <div className="rounded-xl bg-white p-6 shadow">
        <h2 className="mb-5 text-2xl font-bold">
          Derniers mouvements
        </h2>

        <table className="w-full">
          <thead>
            <tr className="border-b">
              <th className="text-left p-3">
                Produit
              </th>

              <th>Type</th>

              <th>Quantité</th>

              <th>Date</th>
            </tr>
          </thead>

          <tbody>
            {recentMovements.map((movement: any) => (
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
                  ).toLocaleDateString("fr-FR")}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}