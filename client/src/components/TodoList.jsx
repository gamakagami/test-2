export default function TodoList({ todos }) {
  return (
    <ul>
      {todos.map((t) => (
        <li key={t._id}>{t.title}</li>
      ))}
    </ul>
  );
}
