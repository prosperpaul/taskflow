import { FiMoon, FiSun, FiCheckSquare } from "react-icons/fi";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { toggleDarkMode } from "../features/ui/uiSlice";

export default function Header() {
  const dispatch = useAppDispatch();
  const darkMode = useAppSelector((s) => s.ui.darkMode);

  return (
    <header className="border-b border-slate-200 bg-white dark:border-slate-700 dark:bg-slate-900">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <div className="flex items-center gap-2">
          <FiCheckSquare className="text-2xl text-indigo-600 dark:text-indigo-400" />
          <h1 className="text-xl font-bold text-slate-800 dark:text-slate-100">
            TaskFlow
          </h1>
        </div>
        <button
          onClick={() => dispatch(toggleDarkMode())}
          className="rounded-full p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          aria-label="Toggle dark mode"
        >
          {darkMode ? <FiSun /> : <FiMoon />}
        </button>
      </div>
    </header>
  );
}
