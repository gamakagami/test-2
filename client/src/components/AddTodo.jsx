import { useState } from "react";

export default function AddTodo({ onAdd }) {
  const [text, setText] = useState("");

  return (
    <div>
      <input value={text} onChange={(e) => setText(e.target.value)} />
      <button onClick={() => onAdd(text)}>Add</button>
    </div>
  );
}
