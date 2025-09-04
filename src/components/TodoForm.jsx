import { useState } from "react";
import { useTodo } from "../contexts/TodoContext";

function TodoForm() {
  const [todo, setTodo] = useState("");
  const { addTodo } = useTodo();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!todo.trim()) return;

    addTodo({ todo, completed: false });
    setTodo(""); 
  };

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
     <input
  type="text"
  value={todo}
  onChange={(e) => setTodo(e.target.value)}
  placeholder="Enter todo..."
  className="w-full px-3 py-2 rounded-lg text-black bg-white focus:outline-none focus:ring-2 focus:ring-blue-400"
/>
      <button
        type="submit"
        className="px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600"
      >
        Add
      </button>
    </form>
  );
}

export default TodoForm;
