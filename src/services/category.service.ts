export async function getCategories() {
  const res = await fetch("/api/categories");

  return res.json();
}

export async function getCategory(id: string) {
  const res = await fetch(`/api/categories/${id}`);

  return res.json();
}

export async function createCategory(data: object) {
  const res = await fetch("/api/categories", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
}

export async function updateCategory(
  id: string,
  data: object
) {
  const res = await fetch(`/api/categories/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  return res.json();
}

export async function archiveCategory(id: string) {
  const res = await fetch(`/api/categories/${id}`, {
    method: "DELETE",
  });

  return res.json();
}