const Task = require("../../model/task.model");
const ApiResponse = require("../../utils/ApiResponse");
const TryCatch = require("../../utils/TryCatch");

const getAllTasksAdmin = TryCatch(async (req, res) => {
  const tasks = await Task.find({})
    .populate("createdBy", "name email")
    
  res
    .status(200)
    .json(new ApiResponse(200, "All tasks fetched successfully", true, {tasks,role:req.user.role}));
});

module.exports = getAllTasksAdmin;
