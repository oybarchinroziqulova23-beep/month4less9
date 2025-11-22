import "dotenv/config";
import express from "express";
import { connectDB } from "./src/config/db.js";
import courseRoutes from "./src/router/course.routes.js";

const app = express();
app.use(express.json());
connectDB();
app.use("/api/courses", courseRoutes);
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server ${PORT}-portda ishga tushdi`);
});
