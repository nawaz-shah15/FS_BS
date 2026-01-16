// import app from "./app.js";

// app.listen(process.env.PORT, ()=>{
//     console.log(`SERVER HAS STARTED AT PORT ${process.env.PORT}`);
// })


// server.js
import dotenv from "dotenv";

// ✅ MUST BE FIRST
dotenv.config({ path: "./config/config.env" });

import app from "./app.js";
import { dbConnection } from "./database/dbConnection.js";

// ✅ CONNECT DB ONLY ONCE
dbConnection();

const PORT = process.env.PORT || 4000;

app.listen(PORT, () => {
  console.log(`SERVER HAS STARTED AT PORT ${PORT}`);
});

