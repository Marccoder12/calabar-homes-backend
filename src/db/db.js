import db from "./schema.js"

export const getUsers = ({role}) => {
    const result = db.prepare(`SELECT * FROM users WHERE role = ?`).get(role);
    return result;
} 

export const getAllUsers = () => {
    const result = db.prepare(`SELECT * FROM users`).all();
    console.log("USERS LISTED: ", JSON.stringify(result));
    return result;
} 
