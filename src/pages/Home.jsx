import { useState } from "react";
import useTodoStore from "../store/todoStore";
import CreateIcon from "@mui/icons-material/Create";

const Home = () => {
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [editingTitle, setEditingTitle] = useState("");

  const theme = useTodoStore((state) => state.theme);
  const tasks = useTodoStore((state) => state.tasks);
  const deleteTask = useTodoStore((state) => state.deleteTask);
  const toggleTask = useTodoStore((state) => state.toggleTask);
  const editTask = useTodoStore((state) => state.editTask);

  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase()),
  );

  const completedTasks = tasks.filter((task) => task.completed).length;

  const startEditing = (task) => {
    setEditingId(task.id);
    setEditingTitle(task.title);
  };
  const saveEdit = (id) => {
    if (!editingTitle.trim()) return;

    editTask(id, editingTitle.trim());

    setEditingId(null);
    setEditingTitle("");
  };

  return (
    <section>
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-3xl font-bold">My Tasks</h2>

        <span className="text-sm text-gray-500">
          {completedTasks} / {tasks.length} completed
        </span>
      </div>

      <input
        type="text"
        value={search}
        onChange={(event) => setSearch(event.target.value)}
        placeholder="Поиск..."
        className={`mb-6 w-full rounded-lg border px-4 py-3 outline-none ${
          theme === "dark"
            ? "border-slate-700 bg-slate-800 text-white placeholder:text-gray-400"
            : "border-gray-300 bg-white text-gray-900"
        }`}
      />

      {filteredTasks.length === 0 ? (
        <p className="text-gray-500">Список задач пуст.</p>
      ) : (
        <div className="space-y-3">
          {filteredTasks.map((task) => (
            <div
              key={task.id}
              className={`flex items-center gap-4 rounded-xl border px-4 py-3 shadow-sm transition-colors duration-300 ${
                theme === "dark"
                  ? "border-slate-700 bg-slate-900"
                  : "border-gray-200 bg-white"
              }`}
            >
              <button
                onClick={() => toggleTask(task.id)}
                className={`flex h-6 w-6 items-center justify-center rounded-md border-2 transition ${
                  task.completed
                    ? "border-blue-600 bg-blue-600 text-white"
                    : "border-gray-300 bg-white"
                }`}
              >
                {task.completed && "✓"}
              </button>

              {editingId === task.id ? (
                <>
                  <input
                    type="text"
                    value={editingTitle}
                    onChange={(event) => setEditingTitle(event.target.value)}
                    className={`flex-1 rounded-lg border px-3 py-2 outline-none ${
                      theme === "dark"
                        ? "border-slate-700 bg-slate-800 text-white"
                        : "border-gray-300 bg-white text-gray-900"
                    }`}
                  />

                  <button
                    onClick={() => saveEdit(task.id)}
                    className="text-xl text-green-500 transition hover:text-green-600"
                  >
                    ✓
                  </button>
                </>
              ) : (
                <>
                  <h3
                    className={`flex-1 text-lg transition ${
                      task.completed
                        ? "text-gray-400 line-through"
                        : theme === "dark"
                          ? "text-white"
                          : "text-gray-800"
                    }`}
                  >
                    {task.title}
                  </h3>

                  <button
                    onClick={() => startEditing(task)}
                    className="text-xl text-gray-400 transition hover:text-blue-500"
                  >
                    <CreateIcon />
                  </button>
                </>
              )}

              <button
                onClick={() => deleteTask(task.id)}
                className="text-2xl text-gray-400 transition hover:text-red-500"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};

export default Home;
