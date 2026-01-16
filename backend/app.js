// import express from "express";
// import dotenv from "dotenv";
// import cors from "cors";
// import { errorMiddleware } from "./middlewares/error.js";
// import reservationRouter from "./routes/reservationRoute.js";
// import { dbConnection } from "./database/dbConnection.js";

// const app = express();
// dotenv.config({ path: "./config/config.env" });

// app.use(
//   cors({
//     origin: [process.env.FRONTEND_URL],
//     methods: ["POST"],
//     credentials: true,
//   })
// );
// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// app.use("/api/v1/reservation", reservationRouter);
// app.get("/", (req, res, next)=>{return res.status(200).json({
//   success: true,
//   message: "HELLO WORLD AGAIN"
// })})

// dbConnection();

// app.use(errorMiddleware);

// export default app;



// // app.js
// import express from "express";
// import cors from "cors";
// import { errorMiddleware } from "./middlewares/error.js";
// import reservationRouter from "./routes/reservationRoute.js";

// const app = express();

// app.use(
//   cors({
//     origin: [
//       process.env.FRONTEND_URL,
//       process.env.FRONTEND_URL_PROD,
//     ],
//     methods: ["GET", "POST", "PUT", "DELETE"],
//     credentials: true,
//   })
// );

// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// app.use("/api/v1/reservation", reservationRouter);

// app.get("/", (req, res) => {
//   res.status(200).json({
//     success: true,
//     message: "HELLO WORLD AGAIN",
//   });
// });

// app.use(errorMiddleware);

// export default app;


import express from "express";
import cors from "cors";
import reservationRouter from "./routes/reservationRoute.js";
import { errorMiddleware } from "./middlewares/error.js";

const app = express();

/* ✅ Parsers FIRST */
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

/* ✅ CORS — FUNCTION MODE (FIXES YOUR ISSUE) */
app.use(
  cors({
    origin: (origin, callback) => {
      const allowedOrigins = [
        "http://localhost:5173",
        "https://mern-stack-restaurant-reservation.vercel.app",
      ];

      // allow server-to-server / postman
      if (!origin) return callback(null, true);

      if (allowedOrigins.includes(origin)) {
        callback(null, true);
      } else {
        callback(new Error("CORS blocked: " + origin));
      }
    },
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

/* ✅ Preflight — REQUIRED */
app.options("*", cors());

/* ✅ Routes */
app.use("/api/v1/reservation", reservationRouter);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "HELLO WORLD AGAIN",
  });
});

/* ✅ Error handler LAST */
app.use(errorMiddleware);

export default app;
