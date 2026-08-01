export async function getMovements() {
  const res = await fetch("/api/stock/movements", {
    cache: "no-store",
  });

  return res.json();
}

export async function createMovement(data: {
  productId: string;
  type: "IN" | "OUT";
  quantity: number;
  note: string;
}) {
  const res = await fetch("/api/stock/movements", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
}