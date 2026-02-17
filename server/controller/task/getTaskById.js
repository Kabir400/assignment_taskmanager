const Task = require("../../model/task.model");
const ApiError = require("../../utils/ApiError");
const ApiResponse = require("../../utils/ApiResponse");
const TryCatch = require("../../utils/TryCatch");

const getTaskById = TryCatch(async (req, res) => {
  const { id } = req.params;

  const task = await Task.findById(id).populate("createdBy", "name email ");

  if (!task) {
    throw new ApiError(404, "Task not found");
  }

  res
    .status(200)
    .json(new ApiResponse(200, "Task fetched successfully", true, {task,role:req.user.role}));
});

module.exports = getTaskById; 
