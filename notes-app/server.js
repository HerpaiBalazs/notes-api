import express from "express";
import cors from "cors";
import path from "path";
import authRoutes from "./routes/authRoutes.js";
import notesRoutes from "./routes/notesRoutes.js";


import "./models/usersModel.js";
import "./models/notesModel.js";

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(path.resolve(), "public")));

app.use("/api/auth", authRoutes);
app.use("/api/notes", notesRoutes);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
