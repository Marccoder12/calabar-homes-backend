import db from "./schema.js"

export const getUsers = ({role}) => {
    db.execute({sql: `SELECT * FROM users WHERE role = ?`, args: [role]}).then((result) => {
        console.log("USERS LISTED: ", JSON.stringify(result));
        return result;
    });
} 

export const getAllUsers = () => {
    db.execute({sql: `SELECT * FROM users`}).then((result) => {
        console.log("USERS LISTED: ", JSON.stringify(result));
        return result;
    });
} 
