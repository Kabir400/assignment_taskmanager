const Task = require("../../model/task.model");
const ApiError = require("../../utils/ApiError");
const ApiResponse = require("../../utils/ApiResponse");
const TryCatch = require("../../utils/TryCatch");

const deleteTask = TryCatch(async (req, res) => {
  const { id } = req.params;

  const task = await Task.findById(id);

  if (!task) {
    throw new ApiError(404, "Task not found");
  }


  await task.deleteOne();

  res
    .status(200)
    .json(new ApiResponse(200, "Task deleted successfully", true,{role:req.user.role}));
});

module.exports = deleteTask;
