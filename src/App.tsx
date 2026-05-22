import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "./app/hooks";
import { fetchTasks } from "./features/tasks/tasksSlice";
import { fetchUsers } from "./features/users/usersSlice";
import Header from "./components/Header";
import SummaryCard from "./components/SummaryCard";
import Filters from "./components/Filters";
import TaskList from "./components/TaskList";
import TaskDetailsModal from "./components/TaskDetailsModal";

export default function App() {
  const dispatch = useAppDispatch();
  const darkMode = useAppSelector((s) => s.ui.darkMode);
  const selectedTaskId = useAppSelector((s) => s.ui.selectedTaskId);

  // single mount: fire both fetches in parallel
  useEffect(() => {
    dispatch(fetchTasks());
    dispatch(fetchUsers());
  }, [dispatch]);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen bg-slate-50 text-slate-900 transition-colors dark:bg-slate-900 dark:text-slate-100">
        <Header />
        <main className="mx-auto max-w-6xl px-4 py-6">
          <SummaryCard />
          <Filters />
          <TaskList />
        </main>
        {selectedTaskId !== null && <TaskDetailsModal />}
      </div>
    </div>
  );
}
