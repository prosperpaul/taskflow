import { FiClipboard, FiCheckCircle, FiClock, FiTrendingUp } from "react-icons/fi";
import { useAppSelector } from "../app/hooks";

export default function SummaryCard() {
  const tasks = useAppSelector((s) => s.tasks.items);

  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const pending = total - completed;
  const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

  const stats = [
    { label: "Total", value: total, icon: FiClipboard, color: "text-slate-500" },
    { label: "Completed", value: completed, icon: FiCheckCircle, color: "text-green-600" },
    { label: "Pending", value: pending, icon: FiClock, color: "text-amber-600" },
    { label: "Progress", value: `${percent}%`, icon: FiTrendingUp, color: "text-indigo-600" },
  ];

  return (
    <section className="mb-6 grid grid-cols-2 gap-3 md:grid-cols-4">
      {stats.map(({ label, value, icon: Icon, color }) => (
        <div
          key={label}
          className="rounded-lg border border-slate-200 bg-white p-4 dark:border-slate-700 dark:bg-slate-800"
        >
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-500 dark:text-slate-400">{label}</span>
            <Icon className={`text-lg ${color}`} />
          </div>
          <p className="mt-2 text-2xl font-bold text-slate-800 dark:text-slate-100">
            {value}
          </p>
        </div>
      ))}

      <div className="col-span-2 md:col-span-4">
        <div className="h-2 w-full overflow-hidden rounded bg-slate-200 dark:bg-slate-700">
          <div
            className="h-full bg-indigo-600"
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>
    </section>
  );
}
