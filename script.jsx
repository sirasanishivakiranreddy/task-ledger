const { useState, useEffect, useCallback, memo } = React;

// Reads the current filter from the URL hash, e.g. "#/active" -> "active"
function getRouteFilter() {
  const hash = window.location.hash.replace("#/", "");
  return ["all", "active", "completed"].includes(hash) ? hash : "all";
}

// memo() skips re-rendering a row if its own props haven't changed —
// so toggling one task doesn't re-render every other <TaskItem> in the list.
const TaskItem = memo(function TaskItem({ task, onToggle, onDelete }) {
  return (
    <li className={"entry" + (task.completed ? " completed" : "")}>
      <button
        type="button"
        aria-pressed={task.completed}
        aria-label={task.completed ? "Mark as not done" : "Mark as done"}
        className={"mark" + (task.completed ? " checked" : "")}
        onClick={() => onToggle(task.id)}
      />
      <span className="entry-text">{task.text}</span>
      <button
        type="button"
        className="clear-btn"
        aria-label={"Delete " + task.text}
        onClick={() => onDelete(task.id)}
      >
        ×
      </button>
    </li>
  );
});

// Filter tabs are real links (#/all, #/active, #/completed) so the URL
// reflects the current view and the browser back/forward buttons work.
function FilterNav({ current }) {
  const routes = [
    { key: "all", label: "All" },
    { key: "active", label: "Active" },
    { key: "completed", label: "Completed" },
  ];
  return (
    <nav className="filters" aria-label="Filter tasks">
      {routes.map((r) => (
        
        <a  key={r.key}
          href={"#/" + r.key}
          className={current === r.key ? "active" : ""}
          aria-current={current === r.key ? "page" : undefined}
        >
          {r.label}
        </a>
      ))}
    </nav>
  );
}

function App() {
  const [tasks, setTasks] = useState([]);
  const [value, setValue] = useState("");
  const [nextId, setNextId] = useState(1);
  const [filter, setFilter] = useState(getRouteFilter());
  const [loading, setLoading] = useState(true);

  // Keep filter state in sync with the URL hash (handles back/forward too)
  useEffect(() => {
    const onHashChange = () => setFilter(getRouteFilter());
    window.addEventListener("hashchange", onHashChange);
    if (!window.location.hash) window.location.hash = "#/all";
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  // REST API call: GET seed tasks from a public REST endpoint on first load
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/todos?_limit=5")
      .then((res) => {
        if (!res.ok) throw new Error("Request failed: " + res.status);
        return res.json();
      })
      .then((data) => {
        const seeded = data.map((item) => ({
          id: item.id,
          text: item.title,
          completed: item.completed,
        }));
        setTasks(seeded);
        setNextId(Math.max(...seeded.map((t) => t.id), 0) + 1);
      })
      .catch(() => setTasks([]))
      .finally(() => setLoading(false));
  }, []);

  const addTask = () => {
    const text = value.trim();
    if (!text) return;
    setTasks((prev) => [...prev, { id: nextId, text, completed: false }]);
    setNextId((id) => id + 1);
    setValue("");
  };

  const toggleTask = useCallback((id) => {
    setTasks((prev) => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t));
  }, []);

  const deleteTask = useCallback((id) => {
    setTasks((prev) => prev.filter(t => t.id !== id));
  }, []);

  const filtered = tasks.filter(t => {
    if (filter === "active") return !t.completed;
    if (filter === "completed") return t.completed;
    return true;
  });

  const open = tasks.filter(t => !t.completed).length;

  return (
    <div className="page">
      <h1>Ledger</h1>
      <div className="tagline">Kept simply.</div>

      <div className="intake">
        <input
          type="text"
          placeholder="Write a new entry..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
          aria-label="New task"
        />
        <button type="button" onClick={addTask}>+ Add</button>
      </div>

      <FilterNav current={filter} />

      {loading ? (
        <div className="empty">fetching entries…</div>
      ) : filtered.length === 0 ? (
        <div className="empty">no entries yet</div>
      ) : (
        <ul className="task-list">
          {filtered.map(t => (
            <TaskItem key={t.id} task={t} onToggle={toggleTask} onDelete={deleteTask} />
          ))}
        </ul>
      )}

      {tasks.length > 0 && (
        <div className="counter">{open} open · {tasks.length - open} done</div>
      )}
    </div>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(<App />);
