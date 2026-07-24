const Todoitems = require("../models/Todoitems");

exports.createTodoItem = async (req, res, next) => {
  console.log(req.body);
  const { task, date } = req.body;
  const todoItem = new Todoitems({ task, date });
  await todoItem.save();
  res.status(201).json(todoItem);
};
exports.getTodoItems = async (req, res, next) => {
  try{
  const todoItems = await Todoitems.find();
  res.json(todoItems);
  } catch (err) {
    next(err);
  }
};
exports.deleteTodoItem = async (req, res, next) => {
  try {
    const { id } = req.params;
    await Todoitems.findByIdAndDelete(id);
    res.status(200).json({ _id: id });
  } catch (err) {
    next(err);
  }
};
exports.markcompleted = async (req, res, next) => {
try{
  const { id } = req.params;
  const todoItem = await Todoitems.findById(id);
  todoItem.completed = true;
  await todoItem.save();
  res.json(todoItem);
} catch (err) {
  next(err);
}
};
