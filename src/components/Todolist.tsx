type Props = {
  todos: string[];
};

const Todolist = ({ todos }: Props) => {
  return (
    <div className="todos">
      {todos.map((t, i) => (
        <p key={i}>{t}</p>
      ))}
    </div>
  );
};

export default Todolist;