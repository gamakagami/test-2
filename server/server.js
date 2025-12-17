import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import todoRoutes from "./routes/todos.js";

const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect("mongodb://localhost:27017/mern-test");

app.use("/api/todos", todoRoutes);

app.listen(5000, () => console.log("Backend running on port 5000"));
