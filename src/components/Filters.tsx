import { FiSearch } from "react-icons/fi";
import { useAppDispatch, useAppSelector } from "../app/hooks";
import {
  setSearch,
  setStatusFilter,
  setUserFilter,
} from "../features/ui/uiSlice";
import type { StatusFilter } from "../features/ui/uiSlice";

const STATUS_OPTIONS: { value: StatusFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "pending", label: "Pending" },
  { value: "completed", label: "Completed" },
];

export default function Filters() {
  const dispatch = useAppDispatch();
  const users = useAppSelector((s) => s.users.items);
  const { selectedUserId, statusFilter, search } = useAppSelector((s) => s.ui);

  return (
    <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
      {/* search */}
      <div className="relative flex-1">
        <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
        <input
          type="text"
          value={search}
          onChange={(e) => dispatch(setSearch(e.target.value))}
          placeholder="Search tasks..."
          className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-10 pr-3 text-sm text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
        />
      </div>

      {/* user dropdown */}
      <select
        value={selectedUserId}
        onChange={(e) =>
          dispatch(
            setUserFilter(e.target.value === "all" ? "all" : Number(e.target.value))
          )
        }
        className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-indigo-500 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
      >
        <option value="all">All users</option>
        {users.map((u) => (
          <option key={u.id} value={u.id}>
            {u.name}
          </option>
        ))}
      </select>

      {/* status pills */}
      <div className="flex gap-1 rounded-lg border border-slate-200 bg-white p-1 dark:border-slate-700 dark:bg-slate-800">
        {STATUS_OPTIONS.map((opt) => (
          <button
            key={opt.value}
            onClick={() => dispatch(setStatusFilter(opt.value))}
            className={`rounded-md px-3 py-1 text-xs font-medium transition ${
              statusFilter === opt.value
                ? "bg-indigo-600 text-white"
                : "text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-700"
            }`}
          >
            {opt.label}
          </button>
        ))}
      </div>
    </div>
  );
}
