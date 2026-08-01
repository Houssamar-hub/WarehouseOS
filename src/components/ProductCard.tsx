import Link from "next/link";

type Props = {
  product: {
    _id: string;
    name: string;
    sku: string;
    price: number;
    quantity: number;
    category: {
      name: string;
    };
  };
};

export default function ProductCard({
  product,
}: Props) {
  return (
    <div className="rounded-xl bg-white p-6 shadow">
      <h2 className="text-xl font-bold">
        {product.name}
      </h2>

      <p>SKU : {product.sku}</p>

      <p>Catégorie : {product.category?.name}</p>

      <p>{product.price} MAD</p>

      <p>Stock : {product.quantity}</p>

      <Link
        href={`/products/${product._id}`}
        className="mt-4 inline-block rounded bg-blue-600 px-4 py-2 text-white"
      >
        Détails
      </Link>
    </div>
  );
}