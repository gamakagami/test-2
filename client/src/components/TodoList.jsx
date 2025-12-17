export default function TodoList({ todos }) {
  return (
    <ul>
       {todos.map((t) => (
        <li key={t._id} onClic
         {t.text} {t.completed ? "✓" : ""}
       </li>
     ))}
    </ul>
  );
}
