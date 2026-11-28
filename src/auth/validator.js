
import { findUserByEmail } from "./utils/index.js";
import { compare } from "bcrypt";

export const validateLogin = async (req, res, next) => {
    const { email, password } = req.body;
    if(!email || !password){
        return res.status(400).json({message: 'Email and password required'});
    }
    if (!email || typeof email !== "string" || !email.includes("@")) {
        return res.status(400).json({message: 'Invalid Email'});
    }

    next();
};
        