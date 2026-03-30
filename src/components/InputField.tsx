import React from "react";

type Props = {
  todo: string;
  setTodo: React.Dispatch<React.SetStateAction<string>>;
  handleAdd: () => void;
};

const InputField = ({ todo, setTodo, handleAdd }: Props) => {
  return (
    <div className="input">
      <input
        value={todo}
        onChange={(e) => setTodo(e.target.value)}
        placeholder="Enter a task"
      />
      <button onClick={handleAdd}>Add</button>
    </div>
  );
};

export default InputField;