import { useEffect, useMemo, useState } from "react";
import AppName from "./components/AppName";
import AddTodo from "./components/AddTodo";
import TodoItems from "./components/TodoItems";
import WelcomeMessage from "./components/WelcomeMessage";
import {
  addItemToServer,
  deleteItemFromServer,
  getItemsFromServer,
  markItemCompletedOnServer,
} from "./services/itemservice";
import "./App.css";

function App() {
  const [todoItems, setTodoItems] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [isAdding, setIsAdding] = useState(false);

  useEffect(() => {
    getItemsFromServer()
      .then(setTodoItems)
      .catch(() => setError("We couldn't load your tasks. Is the API running?"))
      .finally(() => setIsLoading(false));
  }, []);

  const completedCount = useMemo(
    () => todoItems.filter((item) => item.completed).length,
    [todoItems],
  );
  const handleNewItem = async (name, date) => {
    setIsAdding(true);
    setError("");
    try {
      const item = await addItemToServer(name, date);
      setTodoItems((items) => [...items, item]);
    } catch {
      setError("Your task couldn't be saved. Please try again.");
      throw new Error("Unable to add task");
    } finally {
      setIsAdding(false);
    }
  };
  const handleDeleteItem = async (id) => {
    setError("");
    try {
      const deletedId = await deleteItemFromServer(id);
      setTodoItems((items) => items.filter((item) => item.id !== deletedId));
    } catch {
      setError("Your task couldn't be deleted. Please try again.");
    }
  };
  const handleCompleteItem = async (id) => {
    setError("");
    try {
      const updated = await markItemCompletedOnServer(id);
      setTodoItems((items) =>
        items.map((item) => (item.id === id ? updated : item)),
      );
    } catch {
      setError("Your task couldn't be updated. Please try again.");
    }
  };

  return (
    <main className="min-h-screen bg-slate-950 px-4 py-8 sm:px-6 lg:py-14">
      <section className="mx-auto max-w-3xl overflow-hidden rounded-[2rem] bg-slate-50 shadow-2xl shadow-indigo-950/40">
        <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 px-6 py-9 text-white sm:px-10 sm:py-12">
          <div className="absolute -right-12 -top-16 h-52 w-52 rounded-full bg-white/10" />
          <div className="relative">
            <AppName />
            <p className="mt-2 max-w-md text-sm leading-6 text-indigo-100 sm:text-base">
              Keep your day calm, clear, and moving forward - one task at a
              time.
            </p>
            <div className="mt-7 flex gap-3">
              <Stat count={todoItems.length} label="total tasks" />
              <Stat count={completedCount} label="completed" />
            </div>
          </div>
        </div>
        <div className="px-6 py-7 sm:px-10 sm:py-9">
          <AddTodo onNewItem={handleNewItem} isAdding={isAdding} />
          {error && (
            <p
              role="alert"
              className="mt-4 rounded-xl bg-rose-50 px-4 py-3 text-sm font-medium text-rose-700"
            >
              {error}
            </p>
          )}
          {isLoading ? (
            <div className="py-12 text-center text-sm font-medium text-slate-400">
              Loading your tasks...
            </div>
          ) : todoItems.length === 0 ? (
            <WelcomeMessage />
          ) : (
            <TodoItems
              todoItems={todoItems}
              onDeleteClick={handleDeleteItem}
              onCompleteClick={handleCompleteItem}
            />
          )}
        </div>
      </section>
    </main>
  );
}
function Stat({ count, label }) {
  return (
    <div className="rounded-2xl border border-white/20 bg-white/15 px-4 py-2.5 backdrop-blur-sm">
      <p className="text-2xl font-bold leading-none">{count}</p>
      <p className="mt-1 text-xs font-medium text-indigo-100">{label}</p>
    </div>
  );
}
export default App;
