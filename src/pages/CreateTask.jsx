import { useState } from "react";
import { useNavigate } from "react-router-dom";
import useTodoStore from "../store/todoStore";

const CreateTask = () => {
  const [title, setTitle] = useState("");

  const addTask = useTodoStore((state) => state.addTask);
  const theme = useTodoStore((state) => state.theme);

  const navigate = useNavigate();

  const isDark = theme === "dark";

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!title.trim()) return;

    const newTask = {
      id: Date.now(),
      title: title,
      completed: false,
    };

    addTask(newTask);

    navigate("/");
  };

  return (
    <section className="mx-auto max-w-xl">
      <h2 className="mb-6 text-3xl font-bold">Create Task</h2>

      <form
        onSubmit={handleSubmit}
        className={`rounded-xl p-6 shadow transition-colors duration-300 ${
          isDark ? "border border-slate-700 bg-slate-900" : "bg-white"
        }`}
      >
        <label className="mb-2 block font-medium">Task name</label>

        <input
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          placeholder="Enter task name..."
          className={`mb-4 w-full rounded-lg border px-4 py-3 outline-none transition-colors ${
            isDark
              ? "border-slate-700 bg-slate-800 text-white placeholder:text-slate-400 focus:border-blue-500"
              : "border-gray-300 bg-white text-gray-900 focus:border-blue-500"
          }`}
        />

        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700"
        >
          Add
        </button>
      </form>
    </section>
  );
};

export default CreateTask;
