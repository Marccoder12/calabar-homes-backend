import { loginUser, registerUser } from "./service.js";
import { findUserByEmail } from "./utils/index.js";

export const register = async (req, res) => {
  try {
    const { fullname, email, password } = req.body;

    // 1. Await findUserByEmail so it resolves to the user object or null
    const savedUser = await findUserByEmail(email);
    console.log("Existed USER: ", savedUser);

    if (savedUser) {
      return res.status(400).json({
        success: false,
        message: "User Already Exists",
      });
    }

    // 2. Register new user and check the result
    const result = await registerUser({ fullname, email, password });

    if (!result.success) {
      return res.status(400).json({
        success: false,
        message: result.error,
      });
    }

    return res.status(201).json({
      success: true,
      message: "User registered successfully",
    });
  } catch (error) {
    console.log("Error: ", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
};

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    const userAgent = req.get("user-agent") || "unknown";
    const result = await loginUser({
      email,
      password,
      ip: req.ip,
      userAgent,
    });

    if (!result.success) {
      throw new Error(result.error);
    }

    return res
      .status(200)
      .cookie("session", result.token, {
        httpOnly: true,
        // secure: process.env.NODE_ENV === "production",
        secure: true,
        sameSite: "none",
        maxAge: 3 * 24 * 60 * 60 * 1000,
        path: "/",
      })
      .json({
        status: "success",
        message: "User Logged in successfully",
        user: result.user,
      });
  } catch (error) {
    console.log("Error oo: ", error);
    return res.status(401).json({ message: error.message });
  }
};

export const changeRole = async (req, res) => {};
