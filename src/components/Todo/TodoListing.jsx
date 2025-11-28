import React from "react";
import { useSelector } from "react-redux";
import TodoItem from "./TodoItem";

export default function TodoListing() {
  const { value = [] } = useSelector((store) => store.todos); // { values: [...] }
  return (
    <ul className="todo-list" id="todoList">
      {value.map((task, index) => (
        <TodoItem key={index} task={task} />
      ))}
    </ul>
  );
}
