import express from "express";
import cors from "cors";
import todoRoutes from "./routes/todo.routes";
const app = express();

// Позволяет фронту отправлять запросы
app.use(cors());

// Позволяет принимать JSON в body
app.use(express.json());

// Подключим роуты позже
// app.use("/api/todos", todoRoutes);
app.use("/api/todos", todoRoutes);
export default app;
