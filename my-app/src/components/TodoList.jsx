// src/components/TodoList.jsx
import React, { useReducer, useState } from "react";

// Reducer
function todoReducer(state, action) {
    switch (action.type) {
        case "ADD_TODO":
            return [
                ...state,
                { id: Date.now(), text: action.payload, completed: false }
            ];
        case "TOGGLE_TODO":
            return state.map(todo =>
                todo.id === action.payload
                ? { ...todo, completed: !todo.completed }
                : todo
            );
        case "REMOVE_TODO":
            return state.filter(todo => todo.id !== action.payload);
        default:
            return state;
    }
}

export default function TodoList() {
  const [todos, dispatch] = useReducer(todoReducer, []);
  const [input, setInput] = useState("");

  const handleAddTodo = () => {
    if (input.trim() === "") return;
    dispatch({ type: "ADD_TODO", payload: input });
    setInput("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Todo List (useReducer)</h2>
      <input
        value={input}
        onChange={e => setInput(e.target.value)}
        placeholder="Enter a todo..."
      />
      <button onClick={handleAddTodo}>Add</button>

      <ul>
        {todos.map(todo => (
          <li key={todo.id}>
            <input
              type="checkbox"
              checked={todo.completed}
              onChange={() => dispatch({ type: "TOGGLE_TODO", payload: todo.id })}
            />
            <span style={{ textDecoration: todo.completed ? "line-through" : "" }}>
              {todo.text}
            </span>
            <button onClick={() => dispatch({ type: "REMOVE_TODO", payload: todo.id })}>
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}


