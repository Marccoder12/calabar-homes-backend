import db from "../../db/schema.js";

export const findUserByEmail = async (email) => {
  try {
    const result = await db.execute({
      sql: "SELECT * FROM users WHERE email = ?",
      args: [email],
    });

    const user = result.rows[0];

    if (!user) {
      return null;
    }

    console.log("USER FOUND:", JSON.stringify(user));
    return user;
  } catch (error) {
    console.error("Database query error:", error);
    throw error;
  }
};
