type Props = {
  params: Promise<{
    id: string;
  }>;
};

async function getProduct(id: string) {
  const res = await fetch(
    `http://localhost:3000/api/products/${id}`,
    {
      cache: "no-store",
    }
  );

  return res.json();
}

export default async function ProductDetails({
  params,
}: Props) {
  const { id } = await params;

  const product = await getProduct(id);

  return (
    <div className="rounded-xl bg-white p-8 shadow">
      <h1 className="mb-6 text-3xl font-bold">
        {product.name}
      </h1>

      <p>
        <strong>SKU :</strong> {product.sku}
      </p>

      <p>
        <strong>Description :</strong>{" "}
        {product.description}
      </p>

      <p>
        <strong>Catégorie :</strong>{" "}
        {product.category?.name}
      </p>

      <p>
        <strong>Prix :</strong> {product.price} MAD
      </p>

      <p>
        <strong>Stock :</strong>{" "}
        {product.quantity}
      </p>
    </div>
  );
}