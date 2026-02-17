const Task = require("../../model/task.model");
const ApiResponse = require("../../utils/ApiResponse");
const TryCatch = require("../../utils/TryCatch");

const getAllTasks = TryCatch(async (req, res) => {

  const user = req.user;
 
  const filter = {
    createdBy: user._id, 
  };
  const tasks = await Task.find(filter)
    .populate("createdBy", "name email")

  res
    .status(200)
    .json(new ApiResponse(200, "Tasks fetched successfully", true, {role:user.role,tasks}));
});

module.exports = getAllTasks;
