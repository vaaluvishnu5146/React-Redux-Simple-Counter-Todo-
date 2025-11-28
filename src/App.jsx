import { useSelector } from "react-redux";
import "./App.css";
import Counter from "./components/Counter/Counter";
import Todo from "./components/Todo/Todo";
import { Link, Route, Routes } from "react-router";

function App() {
  return (
    <>
      <div>
        <Link to="/">Counter</Link>
        <Link to="/todo">Todo</Link>
      </div>
      <Routes>
        <Route path="/" element={<Counter />} />
        <Route path="/todo" element={<Todo />} />
      </Routes>
    </>
  );
}

export default App;
