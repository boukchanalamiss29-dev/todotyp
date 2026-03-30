import { useState } from "react";
import InputField from "./components/InputField";
import Todolist from "./components/Todolist";
import "./App.css";

function App() {
  const [todo, setTodo] = useState("");
  const [todos, setTodos] = useState<string[]>([]);

  const handleAdd = () => {
    if (!todo) return;
    setTodos([...todos, todo]);
    setTodo("");
  };

  return (
    <div className="App">
      <span className="heading">Todo App</span>

      <InputField
        todo={todo}
        setTodo={setTodo}
        handleAdd={handleAdd}
      />

      <Todolist todos={todos} />
    </div>
  );
}

export default App;