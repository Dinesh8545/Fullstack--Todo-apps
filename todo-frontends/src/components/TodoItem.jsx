function TodoItem({ id, name, dueDate, completed, onDeleteClick, onCompleteClick }) {
  const date = dueDate && !Number.isNaN(new Date(dueDate).getTime())
    ? new Intl.DateTimeFormat("en", { month: "short", day: "numeric", year: "numeric" }).format(new Date(dueDate))
    : null;

  return (
    <li className={`group flex items-center gap-3 rounded-2xl border p-3 transition sm:p-4 ${completed ? "border-emerald-100 bg-emerald-50/60" : "border-slate-200 bg-white hover:border-indigo-200 hover:shadow-md"}`}>
      <button type="button" aria-label={completed ? "Task completed" : `Mark ${name} as complete`} disabled={completed} onClick={() => onCompleteClick(id)} className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 text-xs font-bold ${completed ? "border-emerald-500 bg-emerald-500 text-white" : "border-slate-300 hover:border-indigo-500"}`}>{completed && "OK"}</button>
      <div className="min-w-0 flex-1"><p className={`truncate font-semibold ${completed ? "text-emerald-800 line-through" : "text-slate-700"}`}>{name}</p><p className={`mt-1 text-xs font-medium ${completed ? "text-emerald-600" : "text-slate-400"}`}>{completed ? "Completed" : date ? `Due ${date}` : "No due date"}</p></div>
      <button type="button" aria-label={`Delete ${name}`} onClick={() => onDeleteClick(id)} className="rounded-lg px-2 py-1.5 text-sm font-medium text-slate-400 transition hover:bg-rose-50 hover:text-rose-600">Delete</button>
    </li>
  );
}

export default TodoItem;
