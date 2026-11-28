import db from "../db/schema.js";
import { mkdir, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";


export const uploadController = (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "No file uploaded"
            });
        }
console.log("USER ID", req.user.id);

        db.prepare(`UPDATE users SET avatar_url = ? WHERE id = ?`)
            .run(
                `uploads/avatars/${req.file.filename}`,
                req.user.id
            );

        res.status(200).json({
            message: "Upload successful",
            file: {
                filename: req.file.filename,
                originalName: req.file.originalname,
                size: req.file.size,
                mimetype: req.file.mimetype,
                path: req.file.path
            }
        });

    } catch (err) {
        next(err);
    }
};


export const downloadController = (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "No file uploaded"
            });
        }
console.log("USER ID", req.user.id);

        const result = db.prepare(`SELECT avatar_url from WHERE id = ?`)
            .get(
                req.user.id
            );

        res.status(200).json({
            message: "Upload successful",
                avatar_url: result
        });

    } catch (err) {
        next(err);
        
    }
};