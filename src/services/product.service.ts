export async function getProducts() {
  const res = await fetch("/api/products", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Erreur lors du chargement des produits");
  }

  return res.json();
}

export async function getProduct(id: string) {
  const res = await fetch(`/api/products/${id}`);

  if (!res.ok) {
    throw new Error("Produit introuvable");
  }

  return res.json();
}

export async function createProduct(data: {
  name: string;
  sku: string;
  description: string;
  category: string;
  price: number;
  quantity: number;
}) {
  const res = await fetch("/api/products", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
}

export async function updateProduct(
  id: string,
  data: object
) {
  const res = await fetch(`/api/products/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
}

export async function archiveProduct(id: string) {
  const res = await fetch(`/api/products/${id}`, {
    method: "DELETE",
  });

  return res.json();
}