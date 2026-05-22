import { FiX, FiMail, FiPhone, FiGlobe, FiBriefcase } from "react-icons/fi";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import { closeTaskDetails } from "../features/ui/uiSlice";

export default function TaskDetailsModal() {
  const dispatch = useAppDispatch();
  const selectedTaskId = useAppSelector((s) => s.ui.selectedTaskId);
  const task = useAppSelector((s) =>
    s.tasks.items.find((t) => t.id === selectedTaskId)
  );
  const user = useAppSelector((s) =>
    task ? s.users.items.find((u) => u.id === task.userId) : undefined
  );

  if (!task) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
      onClick={() => dispatch(closeTaskDetails())}
    >
      <div
        className="w-full max-w-md rounded-lg bg-white p-6 shadow-lg dark:bg-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-4 flex items-start justify-between gap-2">
          <div>
            <span
              className={`mb-2 inline-block rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide ${
                task.completed
                  ? "bg-green-100 text-green-700 dark:bg-green-900/50 dark:text-green-300"
                  : "bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300"
              }`}
            >
              {task.completed ? "Completed" : "Pending"}
            </span>
            <h2 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
              {task.title}
            </h2>
            <p className="text-xs text-slate-400">Task #{task.id}</p>
          </div>
          <button
            onClick={() => dispatch(closeTaskDetails())}
            className="rounded-full p-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-700"
            aria-label="Close"
          >
            <FiX />
          </button>
        </div>

        <div className="rounded-lg border border-slate-200 p-4 dark:border-slate-700">
          <p className="mb-3 text-xs font-semibold uppercase text-slate-400">
            Assigned to
          </p>
          {user ? (
            <div className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
              <p className="text-base font-medium">{user.name}</p>
              <p className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <FiMail /> {user.email}
              </p>
              <p className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <FiPhone /> {user.phone}
              </p>
              <p className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <FiGlobe /> {user.website}
              </p>
              <p className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                <FiBriefcase /> {user.company.name}
              </p>
            </div>
          ) : (
            <p className="text-sm text-slate-500">User info unavailable</p>
          )}
        </div>
      </div>
    </div>
  );
}
