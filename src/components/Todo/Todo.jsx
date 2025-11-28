import React, { useRef } from "react";
import "../../styles/Todo.css";
import { useDispatch } from "react-redux";
import TodoForm from "./TodoForm";
import TodoListing from "./TodoListing";

export default function Todo() {
  return (
    <div className="container">
      <h1>To-Do List</h1>
      <TodoForm />
      <TodoListing />
    </div>
  );
}
