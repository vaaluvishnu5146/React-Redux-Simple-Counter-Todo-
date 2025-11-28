import React, { useRef } from "react";
import { useDispatch } from "react-redux";
import { save } from "../../redux/slices/todos.slice";

export default function TodoForm() {
  const dispatcher = useDispatch();
  const taskRef = useRef(null);

  function handleSubmit(e) {
    if (e.type === "click" || e.key === "Enter") {
      var task = taskRef.current.value.trim();
      if (task.length === 0) return;
      dispatcher(
        save({ title: taskRef.current.value.trim(), isCompleted: false })
      );
      taskRef.current.value = "";
    }
  }
  return (
    <div className="input-group">
      <input
        ref={taskRef}
        type="text"
        id="taskInput"
        placeholder="Add a new task..."
        maxLength="100"
        onKeyDown={handleSubmit}
      />
      <button id="addButton" onClick={handleSubmit}>
        Add
      </button>
    </div>
  );
}
