import express from "express";
import { createHash } from "node:crypto"
import { login, register } from "./controller.js";
import { authenticate } from "./middleware.js";
import { validateLogin } from "./validator.js";
import cookieParser from "cookie-parser";
import db from "../db/schema.js";

const authRouter = express.Router();

authRouter.post("/register", register);
authRouter.post("/login", validateLogin, login);
authRouter.get("/me", authenticate, (req, res) => {
    res.status(200).json({
        success: true,
        user: req.user
    });
});
export default authRouter;


authRouter.post("/logout", (req, res) => {
    const token = req.cookies.session;
console.log("RAW TOKEN: ", token);
    try{

        //   clear the cookie in user's browser
        res.clearCookie("session", {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
    path: "/"
  });

  // 2. Hash the raw token
  const tokenHash = createHash("sha256")
      .update(token)
      .digest("hex");
      
      //   revoke user's session time
      const revokedAt = new Date(Date.now()).toISOString();
      
const result = db.prepare(`UPDATE sessions SET revoked_at = ? WHERE token = ?`).run(revokedAt, tokenHash);

console.log("RESULT: ", result)

  res.status(200).json({
      success: true,
      message: "Logged out Successfully!"
    })
}catch(error){
    console.log("LOGOUT ERROR: ", error);
    res.status(500).json({success: false, error: `Internal Server Error: ${error}`});
}
});