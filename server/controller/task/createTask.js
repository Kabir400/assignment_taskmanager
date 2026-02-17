const Task = require("../../model/task.model.js");
const ApiError = require("../../utils/ApiError");
const ApiResponse = require("../../utils/ApiResponse");
const TryCatch = require("../../utils/TryCatch");

const createTask = TryCatch(async (req, res) => {
  const { title, description, status, priority, dueDate } = req.body;

  // Validation 
  if (!title) {
    throw new ApiError(400, "Title is required");
  }

  // Create the task
  const task = await Task.create({
    title,
    description,
    status,
    priority,
    dueDate,
    createdBy: req.user._id,
  });

  res
    .status(201)
    .json(new ApiResponse(201, "Task created successfully", true, {task,role:req.user.role}));
});

module.exports = createTask;
