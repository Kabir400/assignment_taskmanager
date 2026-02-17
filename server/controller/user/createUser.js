const ApiError = require("../../utils/ApiError");
const ApiResponse = require("../../utils/ApiResponse");
const TryCatch = require("../../utils/TryCatch");
const User = require("../../model/user.model");

const createUser = TryCatch(async (req, res) => {
  const { name, email, password} = req.body;

  // Check if user already exists
  const isExistingUser = await User.findOne({ email });

  if (isExistingUser) {
    throw new ApiError(400, "User with this email already exists");
  }

  // Create user
  const user = await User.create({
    name,
    email,
    password,
    role:"user",
  });

  // Omit password from response
  const userResponse = user.toObject();
  delete userResponse.password;

  res
    .status(201)
    .json(new ApiResponse(201, "User created successfully", true, userResponse));
});

module.exports = createUser;
