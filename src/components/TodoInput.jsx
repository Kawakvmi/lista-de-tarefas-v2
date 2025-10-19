import { useRef } from "react";
import { useSetRecoilState } from "recoil";
import { todosAtom } from "../atoms/todosAtom";

export default function TodoInput() {
  const inputRef = useRef(null);
  const setTodos = useSetRecoilState(todosAtom);

  function add() {
    const value = (inputRef.current?.value ?? "").trim();
    if (!value) return;
    const newTodo = { id: crypto.randomUUID(), text: value, done: false };
    setTodos(prev => [newTodo, ...prev]);
    inputRef.current.value = "";
    inputRef.current.focus();
  }

  function handleKey(e) {
    if (e.key === "Enter") add();
  }

  return (
    <section className="panel">
      <div className="input-row">
        <input
          ref={inputRef}
          type="text"
          placeholder="Digite uma tarefa e pressione Enter…"
          onKeyDown={handleKey}
        />
        <button onClick={add} className="btn btn-primary">
          Adicionar
        </button>
      </div>
    </section>
  );
}
