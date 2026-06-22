import express from "express";
import dotenv from "dotenv";
import connect from "./config/db.js";

import AuthRouter from "./Routes/AuthRouter.js";
import CountryRouter from "./Routes/CountryRouter.js";
import StateRouter from "./Routes/StateRouter.js";
import CitiesRouter from "./Routes/CitiesRouter.js";
import UserRouter from "./Routes/UserRouter.js";
import TaskRouter from "./Routes/TaskRouter.js";

import cookieParser from "cookie-parser";
import cors from "cors";
import path from "path";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3200;

// Database Connection
connect();

// Middleware
app.use(express.json());
app.use(cookieParser());

app.use(
  cors({
    origin: "http://localhost:5173",
    credentials: true,
  })
);

// Static Folder for Images
app.use(
  "/uploads",
  express.static(path.join(process.cwd(), "public/uploads"))
);

// Test Route
app.get("/ping", (req, res) => {
  res.send("PONG");
});

// Routes
app.use("/auth", AuthRouter);
app.use("/country", CountryRouter);
app.use("/state", StateRouter);
app.use("/city", CitiesRouter);
app.use("/user", UserRouter);
app.use("/task", TaskRouter);

// Start Server
app.listen(PORT, () => {
  console.log(
    `Server is running on PORT: ${PORT}`
  );
});