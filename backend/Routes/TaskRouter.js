import express from 'express';
import { completeTask, createTask, deleteTask, getTaskById, getTasks, updateTask } from '../controller/taskController.js';

const TaskRouter = express.Router();

TaskRouter.post("/add-task", createTask);
TaskRouter.get("/all-task", getTasks);
TaskRouter.get("/:id", getTaskById);
TaskRouter.put("/update-task/:id", updateTask);
TaskRouter.delete("/delete-task/:id", deleteTask);
TaskRouter.patch(
  "/complete/:id",
  completeTask
);

export default TaskRouter;