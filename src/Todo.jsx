import React, { useState } from 'react'

function Todo() {
  const [todo, setTodo] = useState(["walk", "run", "read"]);
  const [task, setTask] = useState("");
  const [isEdit, setIsEdit] = useState(null);

  const handleTask = (e) => {
    setTask(e.target.value);
  };

  const handleTodo = () => {
    if (isEdit !== null) {
      const updated = todo.map((t, i) => (i === isEdit ? task : t));
      setTodo(updated);
      setIsEdit(null);
    } else {
      setTodo([...todo, task]);
    }
    setTask("");
  };

  const editTask = (id) => {
    setIsEdit(id);
    setTask(todo[id]);
  };

  return (
    <div>
      <input
        type='text'
        placeholder='enter your task'
        onChange={handleTask}
        value={task}
      />
      <button onClick={handleTodo}>Set</button>
      <ol>
        {todo.map((Task, id) => (
          <li key={id}>
            {Task}
            <button onClick={() => editTask(id)}>edit</button>
          </li>
        ))}
      </ol>
    </div>
  );
}

export default Todo;
