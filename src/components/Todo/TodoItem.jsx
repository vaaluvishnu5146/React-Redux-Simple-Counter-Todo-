import React from "react";
import { useDispatch } from "react-redux";
import { markCompleted, remove } from "../../redux/slices/todos.slice";

export default function TodoItem({ task = { title: "", isCompleted: false } }) {
  const dispatcher = useDispatch();
  return (
    <li
      onClick={() => dispatcher(markCompleted(task.title))}
      className={"todo-item" + (task.isCompleted ? " completed" : "")}
    >
      <span
        className={"todo-item-list" + (task.isCompleted ? "completed" : "")}
      >
        {task.title}
      </span>
      <button
        className="delete-button"
        onClick={() => dispatcher(remove(task.title))}
      >
        &#10005;
      </button>
    </li>
  );
}
