// External Module
const express = require("express");
const todoitemsRouter = express.Router();

// Local Module
const todoitemsController = require("../Controllers/todoitemsController");
todoitemsRouter.get("/", todoitemsController.getTodoItems);
todoitemsRouter.post("/", todoitemsController.createTodoItem);
todoitemsRouter.delete("/:id", todoitemsController.deleteTodoItem);
todoitemsRouter.put("/:id/completed", todoitemsController.markcompleted);

module.exports = todoitemsRouter;