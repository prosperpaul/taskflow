import { FiUser, FiEye, FiCheck } from "react-icons/fi";
import { useAppDispatch } from "../app/hooks";
import { toggleTask } from "../features/tasks/tasksSlice";
import { openTaskDetails } from "../features/ui/uiSlice";
import type { Task } from "../features/tasks/tasksSlice";
import type { User } from "../features/users/usersSlice";

interface Props {
  task: Task;
  user?: User;
}

export default function TaskCard({ task, user }: Props) {
  const dispatch = useAppDispatch();

  return (
    <article className="flex flex-col justify-between rounded-lg border border-slate-200 bg-white p-4 hover:shadow-sm dark:border-slate-700 dark:bg-slate-800">
      <div>
        <div className="mb-3 flex items-start justify-between gap-2">
          <span
            className={`rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
              task.completed
                ? "bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300"
                : "bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300"
            }`}
          >
            {task.completed ? "Completed" : "Pending"}
          </span>
          <span className="text-xs text-slate-400">#{task.id}</span>
        </div>

        <h3
          className={`mb-3 text-sm font-medium leading-snug ${
            task.completed
              ? "text-slate-400 line-through dark:text-slate-500"
              : "text-slate-800 dark:text-slate-100"
          }`}
        >
          {task.title}
        </h3>

        <div className="mb-4 flex items-center gap-1.5 text-xs text-slate-500 dark:text-slate-400">
          <FiUser />
          <span>{user?.name ?? "Unknown user"}</span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 border-t border-slate-100 pt-3 dark:border-slate-700">
        <button
          onClick={() => dispatch(toggleTask(task.id))}
          className={`flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium transition ${
            task.completed
              ? "bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-700 dark:text-slate-300"
              : "bg-green-600 text-white hover:bg-green-700"
          }`}
        >
          <FiCheck />
          {task.completed ? "Undo" : "Complete"}
        </button>
        <button
          onClick={() => dispatch(openTaskDetails(task.id))}
          className="flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-indigo-600 hover:bg-indigo-50 dark:text-indigo-400 dark:hover:bg-slate-700"
        >
          <FiEye />
          View details
        </button>
      </div>
    </article>
  );
}
