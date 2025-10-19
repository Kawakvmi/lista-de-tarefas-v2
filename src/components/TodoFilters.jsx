import { useRecoilState } from "recoil";
import { filterAtom } from "../atoms/filterAtom";

const FILTERS = [
  { key: "all", label: "Todas" },
  { key: "completed", label: "Concluídas" },
  { key: "pending", label: "Pendentes" },
];

export default function TodoFilters() {
  const [filter, setFilter] = useRecoilState(filterAtom);

  return (
    <section className="panel">
      <div className="filters">
        {FILTERS.map(f => (
          <button
            key={f.key}
            className={`btn ${filter === f.key ? "btn-active" : "btn-ghost"}`}
            onClick={() => setFilter(f.key)}
          >
            {f.label}
          </button>
        ))}
      </div>
    </section>
  );
}
