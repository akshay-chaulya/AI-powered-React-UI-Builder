import "./config/index.js";
import express from "express";
import cors from "cors";
import aiRouter from "./routes/ai.routes.js";


const app = express();
app.use(cors());
app.use(express.json());

app.post("/test", (req, res) => {
  res.json({ message: "Backend working" });
});

app.use("/api", aiRouter);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});
