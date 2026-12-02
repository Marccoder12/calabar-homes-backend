import express from "express";
import { authenticate } from "../../auth/middleware.js";
import { getAllUsers, getUsers } from "../../db/db.js";

const adminRouter = express.Router();

adminRouter.get("/get-users", authenticate, async (req, res) => {
    if(req.user.role === "admin"){
        const users = getUsers({role: req.body?.role});
        res.status(200).json({success: true, users: users});
    }
    
});
adminRouter.get("/get-all-users", authenticate, async (req, res) => {
    try{
        if(req.user.role !== "admin"){
           return res.status(200).json({success: true, message: "You're not Authorized to access this endpoint!"});
        }
        console.log("you're authorized");
            const users = getAllUsers();
            return res.status(200).json({success: true, users: users});
    }catch(err){
        
        console.error("Error: ", err)
        res.status(500).json({success: false, message: `internal Server Error: ${err}`});
    }
});

export default adminRouter;