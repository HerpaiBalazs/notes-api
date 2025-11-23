import express from "express";
import { createUser, getUserByEmail } from "../models/usersModel.js";
import bcrypt from "bcrypt";

const router = express.Router();

router.post("/register", (req, res) => {
    const { username, email, password } = req.body;
    if (getUserByEmail(email)) return res.status(400).json({ error: "Email already exists" });

    createUser(username, email, password);
    res.json({ message: "User registered" });
});

router.post("/login", (req, res) => {
    const { email, password } = req.body;
    const user = getUserByEmail(email);
    if (!user) return res.status(400).json({ error: "User not found" });

    if (!bcrypt.compareSync(password, user.password_hash))
        return res.status(400).json({ error: "Wrong password" });

    res.json({ message: "Login OK", userId: user.id, username: user.username });
});

export default router;
