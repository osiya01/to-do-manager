import { Link, NavLink, Outlet } from "react-router-dom";
import useTodoStore from "../store/todoStore";

const Layout = () => {
  const theme = useTodoStore((state) => state.theme);

  const isDark = theme === "dark";

  return (
    <div
      className={`min-h-screen transition-colors duration-300 ${
        isDark ? "bg-slate-950 text-white" : "bg-slate-100 text-slate-900"
      }`}
    >
      <header
        className={`border-b transition-colors duration-300 ${
          isDark ? "border-slate-800 bg-slate-900" : "border-gray-200 bg-white"
        }`}
      >
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            to="/"
            className={`text-xl font-bold ${
              isDark ? "text-white" : "text-slate-900"
            }`}
          >
            Todo Manager
          </Link>

          <ul className="flex gap-6">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) =>
                  isActive
                    ? "font-bold text-blue-500"
                    : isDark
                      ? "text-gray-300"
                      : "text-gray-600"
                }
              >
                Home
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/create"
                className={({ isActive }) =>
                  isActive
                    ? "font-bold text-blue-500"
                    : isDark
                      ? "text-gray-300"
                      : "text-gray-600"
                }
              >
                Create Task
              </NavLink>
            </li>

            <li>
              <NavLink
                to="/settings"
                className={({ isActive }) =>
                  isActive
                    ? "font-bold text-blue-500"
                    : isDark
                      ? "text-gray-300"
                      : "text-gray-600"
                }
              >
                Settings
              </NavLink>
            </li>
          </ul>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        <Outlet />
      </main>
    </div>
  );
};

export default Layout;
