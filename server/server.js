import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import { connectDB } from "./lib/db.js";
import userRouter from "./routes/userRouter.js";

dotenv.config()

const app=express();
app.use(express.json());
app.use(cors());
await connectDB();
app.use("/api/auth",userRouter);
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`✅ Server running on http://localhost:${PORT}`);
});