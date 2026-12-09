import dotenv from "dotenv/config";
import db from "./src/db/schema.js";

import app from "./src/app.js";

const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});