import express from "express";
import { createHash } from "node:crypto";
import { login, register } from "./controller.js";
import { authenticate } from "./middleware.js";
import { validateLogin } from "./validator.js";
import db from "../db/schema.js";

const authRouter = express.Router();

authRouter.post("/register", register);
authRouter.post("/login", validateLogin, login);

authRouter.get("/me", authenticate, (req, res) => {
  res.status(200).json({
    success: true,
    user: req.user,
  });
});

authRouter.post("/logout", async (req, res) => {
  const token = req.cookies.session;
  console.log("RAW TOKEN: ", token);

  try {
    // 1. Clear the cookie in the user's browser
    res.clearCookie("session", {
      httpOnly: true,
      secure: true, // Match the secure/sameSite settings used in login
      sameSite: "none",
      path: "/",
    });

    // 2. Only update the database if a session token actually existed
    if (token) {
      const tokenHash = createHash("sha256").update(token).digest("hex");
      const revokedAt = new Date().toISOString();

      const result = await db.execute({
        sql: `UPDATE sessions SET revoked_at = ? WHERE token = ?`,
        args: [revokedAt, tokenHash],
      });

      console.log("RESULT: ", result);
    }

    return res.status(200).json({
      success: true,
      message: "Logged out Successfully!",
    });
  } catch (error) {
    console.log("LOGOUT ERROR: ", error);
    return res.status(500).json({
      success: false,
      error: `Internal Server Error: ${error.message}`,
    });
  }
});

export default authRouter;
