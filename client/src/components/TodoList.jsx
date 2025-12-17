export default function TodoList({ todos }) {
  return (
    <ul>
       {todos.map((t) => (
        <li key={t._id} onClick={() => onToggle(t._id)}>
         {t.text} {t.completed ? "✓" : ""}
       </li>
     ))}
    </ul>
  );
}
