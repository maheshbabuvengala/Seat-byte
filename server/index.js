import express from "express";
import mongoose from "mongoose";
import cors from "cors";
import superadminRoutes from "./src/routes/superadmin.routes.js";
import authRoutes from "./src/routes/auth.routes.js";
import theatreadminRoutes from "./src/routes/theatreadmin.routes.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/superadmin", superadminRoutes);
app.use("/api/v1/theatreadmin", theatreadminRoutes);

app.get("/", (req, res) => {
  res.send("Hello from Express!");
});
app.get("/health", (req, res) => {
  res.send("<h1>Server Status: UP</h1>");
});

mongoose.connect("mongodb://127.0.0.1:27017/qrsaas")
  .then(() => console.log("Connected to MongoDB"))
  .catch(err => console.error("Could not connect to MongoDB", err));

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
export default app;