import TodoItem from "./TodoItem";

const TodoItems = ({ todoItems, onDeleteClick, onCompleteClick }) => (
  <div className="mt-7">
    <div className="mb-3 flex items-center justify-between">
      <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-slate-400">Your tasks</h2>
      <span className="text-sm font-medium text-slate-400">{todoItems.length} items</span>
    </div>
    <ul className="space-y-3">
      {todoItems.map((item) => <TodoItem key={item.id} {...item} onDeleteClick={onDeleteClick} onCompleteClick={onCompleteClick} />)}
    </ul>
  </div>
);

export default TodoItems;
