import db from "../db/schema.js";
import crypto from "node:crypto";
import { hash, compare } from "bcrypt";
import { findUserByEmail } from "./utils/index.js";

export const registerUser = async ({ fullname, email, password }) => {
  try {
    const hashedPassword = await hash(password, 10);
    const userId = crypto.randomUUID();

    // 1. Await the database insert
    await db.execute({
      sql: `INSERT INTO users (id, fullname, email, password) VALUES (?, ?, ?, ?)`,
      args: [userId, fullname, email, hashedPassword],
    });

    // 2. Check if user already has a bucket
    // hasUserBucket(userId);

    // 3. Add user container
    // addUserBucket(userId);

    return {
      success: true,
      user: { id: userId, fullname, email },
    };
  } catch (error) {
    console.error("Register user Service Error: ", error);
    return {
      success: false,
      error: error.message || "Registration failed",
    };
  }
};

export const loginUser = async ({ email, password, ip, userAgent }) => {
  try {
    // 1. Await findUserByEmail so `user` resolves to the row object (or null)
    const user = await findUserByEmail(email);

    if (!user) {
      return {
        success: false,
        error: "User not Found",
      };
    }

    const isMatch = await compare(password, user.password);
    if (!isMatch) {
      return {
        success: false,
        error: "Wrong Password",
      };
    }

    // 2. Generate a random token and session id
    const sessionId = crypto.randomUUID();
    const token = crypto.randomBytes(32).toString("hex");
    const tokenHashed = crypto.createHash("sha256").update(token).digest("hex");

    const THREE_DAYS = 3 * 24 * 60 * 60 * 1000;
    const expiresAt = new Date(Date.now() + THREE_DAYS).toISOString();

    // 3. Await adding the new session to the table
    await db.execute({
      sql: `INSERT INTO sessions (id, token, user_id, user_agent, ip_address, expires_at) VALUES (?, ?, ?, ?, ?, ?)`,
      args: [sessionId, tokenHashed, user.id, userAgent, ip, expiresAt],
    });

    // 4. Return the token and user details
    return {
      success: true,
      token,
      user: {
        id: user.id,
        fullname: user.fullname,
        email: user.email,
        role: user.role,
      },
      expiresAt,
    };
  } catch (error) {
    console.error("Login user Service Error: ", error);
    return {
      success: false,
      error: "Internal server error",
    };
  }
};
