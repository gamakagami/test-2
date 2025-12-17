export const API_URL = "http://localhost:5000/api/todos";

export async function getTodos() {
  const res = await fetch(API_URL);
  return res.json();
}

export async function addTodo(text) {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title: text, completed: false })
  });
  return res.json();
}

export async function toggleTodo(id) {
  const res = await fetch(`${API_URL}/${id}/toggle`, {
    method: "PATCH"
  });
  return res.json();
}