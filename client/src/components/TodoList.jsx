export default function TodoList({ todos }) {
  return (
    <ul>
      {todos.map((t) => (
       <li>{t.text}</li>
      ))}
    </ul>
  );
}
