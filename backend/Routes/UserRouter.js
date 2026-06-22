import express from "express";
import upload from "../middleware/multer.js";

import {
  addUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} from "../controller/userController.js";

const UserRouter = express.Router();

UserRouter.post(
  "/add-user",
  upload.single("photo"),
  addUser
);

UserRouter.get("/all-users", getUsers);

UserRouter.get("/:id", getUserById);

UserRouter.put(
  "/update-user/:id",
  upload.single("photo"),
  updateUser
);

UserRouter.delete(
  "/delete-user/:id",
  deleteUser
);

export default UserRouter;