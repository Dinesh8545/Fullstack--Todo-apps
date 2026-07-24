const WelcomeMessage = () => (
  <div className="mt-7 rounded-2xl border border-dashed border-indigo-200 bg-indigo-50/50 px-6 py-12 text-center">
    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100 text-2xl">✦</div>
    <h2 className="mt-4 text-lg font-bold text-slate-700">Your list is beautifully clear</h2>
    <p className="mt-1 text-sm text-slate-500">Add a task above to give your day some direction.</p>
  </div>
);

export default WelcomeMessage;
