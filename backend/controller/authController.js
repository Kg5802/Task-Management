import UserModel from "../model/user.model.js";
import { createTokenForUser } from "../service/authentication.js";
import bcrypt from "bcrypt";

/* ===========================
   LOGIN
=========================== */

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await UserModel.findOne({ email });

    if (!user) {
      return res.status(401).json({
        message: "Invalid Email or Password",
        success: false,
      });
    }

    const isPassEqual = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPassEqual) {
      return res.status(401).json({
        message: "Invalid Email or Password",
        success: false,
      });
    }

    const jwtToken = createTokenForUser(user);

    return res.status(200).json({
      message: "Login Successfully",
      success: true,
      jwtToken,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      },
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Internal Server Error",
      success: false,
    });
  }
};

/* ===========================
   SIGNUP
=========================== */

export const signup = async (req, res) => {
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


    const existingUser = await UserModel.findOne({
      email,
    });

    if (existingUser) {
      return res.status(409).json({
        message: "User already exists, please login",
        success: false,
      });
    }

    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    const user = new UserModel({
      firstName,
      lastName,
      email,
      address,
      country,
      state,
      city,
      zipCode,
      password: hashedPassword,
    });

    await user.save();

    return res.status(201).json({
      message: "Signup Successfully",
      success: true,
      user: {
        id: user._id,
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
      },
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Internal Server Error",
      success: false,
    });
  }
};

/* ===========================
   FORGOT PASSWORD
=========================== */

export const forgotpassword = async (
  req,
  res
) => {
  try {
    const { email } = req.body;
    console.log(email);

    const user = await UserModel.findOne({
      email,
    });

    if (!user) {
      return res.status(404).json({
        message: "Email not found",
        success: false,
      });
    }

    return res.status(200).json({
      message: "Email Verified Successfully",
      success: true,
      user: {
        firstName: user.firstName,
        lastName: user.lastName,
      },
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Internal Server Error",
      success: false,
    });
  }
};

/* ===========================
   RESET PASSWORD
=========================== */

export const Resetpassword = async (
  req,
  res
) => {
  try {
    const {email, password } = req.body;

    if (!email || !password) {
      return res.status(401).json({
        message: "Reset Session Expired",
        success: false,
      });
    }

    const user = await UserModel.findOne({
      email,
    });

    if (!user) {
      return res.status(404).json({
        message: "User not found",
        success: false,
      });
    }

    const isSamePassword =
      await bcrypt.compare(
        password,
        user.password
      );

    if (isSamePassword) {
      return res.status(400).json({
        message:
          "New password cannot be same as old password",
        success: false,
      });
    }

    const hashedPassword = await bcrypt.hash(
      password,
      10
    );

    user.password = hashedPassword;

    await user.save();

    return res.status(200).json({
      message:
        "Password Reset Successfully",
      success: true,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Internal Server Error",
      success: false,
    });
  }
};

/* ===========================
   LOGOUT
=========================== */

export const logout = async (req, res) => {
  try {

    return res.status(200).json({
      message: "Logout Successfully",
      success: true,
    });
  } catch (err) {
    console.error(err);

    return res.status(500).json({
      message: "Internal Server Error",
      success: false,
    });
  }
};