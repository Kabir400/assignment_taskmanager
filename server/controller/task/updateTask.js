const Task = require("../../model/task.model");
const ApiError = require("../../utils/ApiError");
const ApiResponse = require("../../utils/ApiResponse");
const TryCatch = require("../../utils/TryCatch");

const updateTask = TryCatch(async (req, res) => {
  const { id } = req.params;
  const { title, description, status, priority, dueDate } = req.body;

  let task = await Task.findById(id);

  if (!task) {
    throw new ApiError(404, "Task not found");
  }


  // Update fields
  task.title = title || task.title;
  task.description = description || task.description;
  task.status = status || task.status;
  task.priority = priority || task.priority;
  task.dueDate = dueDate || task.dueDate;
  
  await task.save();

  res
    .status(200)
    .json(new ApiResponse(200, "Task updated successfully", true, {task,role:req.user.role}));
});

module.exports = updateTask;
