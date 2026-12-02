
import db from "../db/schema.js";
import { existsSync, unlinkSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const storageDir = path.resolve(__dirname, "../../data/storage");

export const uploadController = (req, res, next) => {
    try {
        if (!req.file) {
            return res.status(400).json({
                message: "No file uploaded"
            });
        }

        const userId = req.user.id;
        const newAvatar = `avatars/${req.file.filename}`;

        // Get previous avatar
        const user = db.prepare(
            `SELECT avatar_url FROM users WHERE id = ?`
        ).get(userId);

        // Update database
        try {
            db.prepare(
                `UPDATE users SET avatar_url = ? WHERE id = ?`
            ).run(newAvatar, userId);
        } catch (error) {
            // Remove newly uploaded file if database update fails
            const newPath = path.join(storageDir, newAvatar);

            if (existsSync(newPath)) {
                unlinkSync(newPath);
            }

            throw error;
        }

        // Delete previous avatar
        if (user?.avatar_url) {
            const oldPath = path.resolve(
                storageDir,
                user.avatar_url
            );

            // Ensure deletion stays inside the avatar storage directory
            const avatarDir = path.resolve(storageDir, "avatars");

            if (
                oldPath.startsWith(avatarDir + path.sep) &&
                existsSync(oldPath)
            ) {
                unlinkSync(oldPath);
            }
        }

        res.status(200).json({
            message: "Upload successful",
            avatar_url: newAvatar
        });

    } catch (err) {
        console.error("UPLOAD ERROR:", err);
        next(err);
    }
};

export const downloadController = (req, res, next) => {
    try {
console.log("USER ID", req.user.id);

        const result = db.prepare(`SELECT avatar_url from users WHERE id = ?`)
            .get(
                req.user.id
            );

            if(!result?.avatar_url){
                        res.status(200).json({
                            message: "successful",
                avatar_url: path.join("uploads", "avatars", "_default.png")
        });
                return;
            }
            const url = path.join("uploads", result?.avatar_url);
        res.status(200).json({
            message: "successful",
                avatar_url: url
        });

    } catch (err) {
        console.error("DONWLOAD ERROR:", err);

        next(err);
        
    }
};