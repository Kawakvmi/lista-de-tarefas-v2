import { useRecoilValue } from "recoil";
import { filteredTodosSelector } from "../selectors/filteredTodosSelector";
import TodoItem from "./TodoItem.jsx";

export default function TodoList() {
  const todos = useRecoilValue(filteredTodosSelector);

  if (todos.length === 0) {
    return (
      <section className="panel">
        <p style={{ color: "#94a3b8" }}>
          Nenhuma tarefa por aqui. Adicione a primeira ✨
        </p>
      </section>
    );
  }

  return (
    <section className="panel">
      <div className="list">
        {todos.map(t => (
          <TodoItem key={t.id} todo={t} />
        ))}
      </div>
    </section>
  );
}
