import { FiInbox, FiAlertCircle } from "react-icons/fi";
import { useAppSelector } from "../app/hooks";
import TaskCard from "./TaskCard";
import Skeleton from "./Skeleton";

export default function TaskList() {
  const { items: tasks, status, error } = useAppSelector((s) => s.tasks);
  const users = useAppSelector((s) => s.users.items);
  const { selectedUserId, statusFilter, search } = useAppSelector((s) => s.ui);

  if (status === "loading" || status === "idle") return <Skeleton />;

  if (status === "failed") {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-red-200 bg-red-50 p-10 text-center dark:border-red-900/50 dark:bg-red-950/30">
        <FiAlertCircle className="mb-2 text-3xl text-red-500" />
        <p className="font-medium text-red-700 dark:text-red-300">
          {error ?? "Something went wrong"}
        </p>
      </div>
    );
  }

  const term = search.trim().toLowerCase();
  const filtered = tasks.filter((t) => {
    if (selectedUserId !== "all" && t.userId !== selectedUserId) return false;
    if (statusFilter === "completed" && !t.completed) return false;
    if (statusFilter === "pending" && t.completed) return false;
    if (term && !t.title.toLowerCase().includes(term)) return false;
    return true;
  });

  if (filtered.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 p-10 text-center dark:border-slate-700">
        <FiInbox className="mb-2 text-3xl text-slate-400" />
        <p className="text-slate-500 dark:text-slate-400">No tasks found</p>
        <p className="text-xs text-slate-400">Try adjusting your filters.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {filtered.map((task) => (
        <TaskCard
          key={task.id}
          task={task}
          user={users.find((u) => u.id === task.userId)}
        />
      ))}
    </div>
  );
}
