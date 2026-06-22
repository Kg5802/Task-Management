import UserModel from "../model/user.model.js";

// Helper Function
const getPhotoUrl = (req, photo) => {
  return photo
    ? `${photo}`
    : "";
};

// Add User
export const addUser = async (req, res) => {
  try {
    const {
      firstName,
      lastName,
      email,
      address,
      country,
      state,
      city,
      zipCode,
      password,
    } = req.body;

    const existUser = await UserModel.findOne({ email });

    if (existUser) {
      return res.status(409).json({
        success: false,
        message: "User already exists",
      });
    }

    const photo = req.file ? req.file.filename : "";

    const newUser = await UserModel.create({
      firstName,
      lastName,
      email,
      address,
      country,
      state,
      city,
      zipCode,
      password,
      photo,
    });

    return res.status(201).json({
      success: true,
      message: "User created successfully",
      data: {
        ...newUser.toObject(),
        photo: getPhotoUrl(req, photo),
      },
    });
  } catch (error) {
    console.error("Add User Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get All Users
export const getUsers = async (req, res) => {
  try {
    const users = await UserModel.find().sort({
      createdAt: -1,
    });

    const updatedUsers = users.map((user) => ({
      ...user.toObject(),
      photo: getPhotoUrl(req, user.photo),
    }));

    return res.status(200).json({
      success: true,
      count: updatedUsers.length,
      data: updatedUsers,
    });
  } catch (error) {
    console.error("Get Users Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Get User By Id
export const getUserById = async (req, res) => {
  try {
    const user = await UserModel.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      data: {
        ...user.toObject(),
        photo: getPhotoUrl(req, user.photo),
      },
    });
  } catch (error) {
    console.error("Get User Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Update User
export const updateUser = async (req, res) => {
  try {
    const updateData = { ...req.body };

    if (req.file) {
      updateData.photo = req.file.filename;
    }

    const updatedUser = await UserModel.findByIdAndUpdate(
      req.params.id,
      updateData,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!updatedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: {
        ...updatedUser.toObject(),
        photo: getPhotoUrl(req, updatedUser.photo),
      },
    });
  } catch (error) {
    console.error("Update User Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// Delete User
export const deleteUser = async (req, res) => {
  try {
    const deletedUser = await UserModel.findByIdAndDelete(
      req.params.id
    );

    if (!deletedUser) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    console.error("Delete User Error:", error);

    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};