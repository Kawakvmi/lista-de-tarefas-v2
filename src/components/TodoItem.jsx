import { useSetRecoilState } from "recoil";
import { todosAtom } from "../atoms/todosAtom";

export default function TodoItem({ todo }) {
  const setTodos = useSetRecoilState(todosAtom);

  function toggle() {
    setTodos(prev =>
      prev.map(t => (t.id === todo.id ? { ...t, done: !t.done } : t))
    );
  }

  function remove() {
    setTodos(prev => prev.filter(t => t.id !== todo.id));
  }

  return (
    <div className={`item ${todo.done ? "done" : ""}`}>
      <input
        className="checkbox"
        type="checkbox"
        checked={todo.done}
        onChange={toggle}
      />
      <div className="item-text">{todo.text}</div>
      <button onClick={remove} className="btn btn-danger">
        Remover
      </button>
    </div>
  );
}
