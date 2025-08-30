import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTodo, deleteTodo, updateTodo } from "../redux-toolkit/todo/todoSlice";


function TodoList() {

  const [text, setText] = useState("");
  const [editId, setEditId] = useState(null);
  const todos = useSelector((state) => state.todos.todos);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (text.trim() !== "") {
      dispatch(addTodo(text));
      setText("");
    }
  };

  const handleUpdate = () => {
    if (text.trim() !== "" && editId !== null) {
      dispatch(updateTodo({ id: editId, newText: text }));
      setText("");
      setEditId(null);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Redux Toolkit CRUD</h2>
      <input
        type="text"
        placeholder="Yeni todo yaz..."
        value={text}
        onChange={(e) => setText(e.target.value)}
      />
      {editId ? (
        <button onClick={handleUpdate}>Yenilə</button>
      ) : (
        <button onClick={handleAdd}>Əlavə et</button>
      )}

      <ul>
        {todos.map((todo) => (
          <li key={todo.id}>
            {todo.text}
            <button onClick={() => {
              setText(todo.text);
              setEditId(todo.id);
            }}>Düzəliş</button>
            <button onClick={() => dispatch(deleteTodo(todo.id))}>
              Sil
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoList;
