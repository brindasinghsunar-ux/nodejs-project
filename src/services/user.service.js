const jwt = require("jsonwebtoken");
const User = require("../models/userModel");

const signAccessToken = (user) => user.generateAccessToken();
const signRefreshToken = (user) => user.generateRefreshToken();

const createAndSaveRefreshToken = async (user) => {
  const refreshToken = signRefreshToken(user);
  user.refreshToken = refreshToken;
  await user.save({ validateBeforeSave: false });
  return refreshToken;
};

const registerUser = async (userData) => {
  const { name, email, password, phone, role } = userData;
  // const name=userData.name;
  // const email=userData.email;
  // const password=userData.password;
  // const phone=userData.phone;
  // const role=userData.role;

  // const userName=userData.name;
  // const userEmail=userData.email;
  // const userPassword=userData.password;
  // const userPhone=userData.phone;
  // const userRole=userData.role;

  const existingUser = await User.findOne({ email });
  if (existingUser) {
    const err = new Error("Email already in use");
    err.status = 409;
    throw err;
  }

  const user = await User.create({
    name,
    email,
    password,
    phone,
    role: role || "user",

    // name: userName,
    // email: userEmail,
    // password: userPassword,
    // phone: userPhone,
    // role: userRole || "user",
  });

  const accessToken = signAccessToken(user);
  const refreshToken = await createAndSaveRefreshToken(user);

  return {
    status: "success",
    statusCode: 201,
    accessToken,
    refreshToken,
    role: user.role,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

const loginUser = async (email, password) => {
  if (!email || !password) {
    const err = new Error("Please provide email and password");
    err.status = 400;
    throw err;
  }

  const user = await User.findOne({ email }).select("+password");
  if (!user || !(await user.comparePassword(password))) {
    const err = new Error("Invalid email or password");
    err.status = 401;
    throw err;
  }

  const accessToken = signAccessToken(user);
  const refreshToken = await createAndSaveRefreshToken(user);

  return {
    status: "success",
    statusCode: 200,
    accessToken,
    refreshToken,
    role: user.role,
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
    },
  };
};

const logoutUser = async (userId) => {
  await User.findByIdAndUpdate(userId, { refreshToken: null }, { new: true });
  return { status: "success", message: "Logged out successfully" };
};

const refreshTokensService = async (incomingRefreshToken) => {
  if (!incomingRefreshToken) {
    const err = new Error("Please provide refresh token");
    err.status = 401;
    throw err;
  }

  try {
    const decoded = jwt.verify(incomingRefreshToken, process.env.JWT_REFRESH_SECRET);
    const user = await User.findById(decoded.id);

    if (!user || user.refreshToken !== incomingRefreshToken) {
      const err = new Error("Invalid refresh token");
      err.status = 403;
      throw err;
    }

    const accessToken = signAccessToken(user);

    return {
      status: "success",
      statusCode: 200,
      accessToken,
      role: user.role,
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
    };
  } catch (error) {
    const err = new Error("Refresh token is invalid or expired");
    err.status = 401;
    throw err;
  }
};

const getMeService = async (userId) => {
  const user = await User.findById(userId);
  if (!user) {
    const err = new Error("User not found");
    err.status = 404;
    throw err;
  }
  return user;
};

module.exports = {
  registerUser,
  loginUser,
  logoutUser,
  refreshTokensService,
  getMeService,
};