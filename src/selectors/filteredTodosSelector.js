import { selector } from "recoil";
import { todosAtom } from "../atoms/todosAtom";
import { filterAtom } from "../atoms/filterAtom";

export const filteredTodosSelector = selector({
  key: "filteredTodosSelector",
  get: ({ get }) => {
    const todos = get(todosAtom);
    const filter = get(filterAtom);
    if (filter === "completed") return todos.filter(t => t.done);
    if (filter === "pending") return todos.filter(t => !t.done);
    return todos;
  },
});
