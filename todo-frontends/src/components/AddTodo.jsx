import { useState } from "react";

function AddTodo({ onNewItem, isAdding }) {
  const [todoName, setTodoName] = useState("");
  const [dueDate, setDueDate] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (!todoName.trim()) return;
    try {
      await onNewItem(todoName.trim(), dueDate);
      setTodoName("");
      setDueDate("");
    } catch {
      // Parent shows the error and the fields remain available for retrying.
    }
  };

  return (
    <form onSubmit={handleSubmit} className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm sm:p-4">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label className="sr-only" htmlFor="todo-name">Task</label>
        <input id="todo-name" type="text" placeholder="What needs to be done?" value={todoName} onChange={(event) => setTodoName(event.target.value)} className="min-w-0 flex-1 rounded-xl border-0 bg-slate-100 px-4 py-3 text-sm font-medium outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-indigo-500" />
        <label className="sr-only" htmlFor="due-date">Due date</label>
        <input id="due-date" type="date" value={dueDate} onChange={(event) => setDueDate(event.target.value)} className="rounded-xl border-0 bg-slate-100 px-4 py-3 text-sm font-medium text-slate-600 outline-none focus:ring-2 focus:ring-indigo-500" />
        <button type="submit" disabled={!todoName.trim() || isAdding} className="rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">{isAdding ? "Adding…" : "Add task"}</button>
      </div>
    </form>
  );
}

export default AddTodo;
