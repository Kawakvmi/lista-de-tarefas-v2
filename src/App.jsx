import TodoInput from "./components/TodoInput.jsx";
import TodoFilters from "./components/TodoFilters.jsx";
import TodoList from "./components/TodoList.jsx";

export default function App() {
  return (
    <div className="app">
      <header className="container">
        <h1>Lista de Tarefas — v2</h1>
      </header>

      <main className="container">
        <TodoInput />
        <TodoFilters />
        <TodoList />
      </main>

      <footer className="container footer">
        <small>Recoil • Vite • React</small>
      </footer>
    </div>
  );
}
