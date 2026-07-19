import Switch from "@mui/material/Switch";
import useTodoStore from "../store/todoStore";

const Settings = () => {
  const theme = useTodoStore((state) => state.theme);
  const toggleTheme = useTodoStore((state) => state.toggleTheme);

  const isDark = theme === "dark";

  return (
    <section>
      <h2 className="mb-6 text-3xl font-bold">Settings</h2>

      <ul className="list-disc pl-5">
        <li className="font-bold">
          Switch theme
          <Switch checked={isDark} onChange={toggleTheme} />
        </li>
      </ul>
    </section>
  );
};

export default Settings;
