import db from "../database.js";
import bcrypt from "bcrypt";

db.prepare(`
CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    username TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL
)
`).run();

export const createUser = (username, email, password) => {
    const hash = bcrypt.hashSync(password, 10);
    return db.prepare(
        "INSERT INTO users (username, email, password_hash) VALUES (?, ?, ?)"
    ).run(username, email, hash);
};

export const getUserByEmail = (email) =>
    db.prepare("SELECT * FROM users WHERE email = ?").get(email);

export const getUserById = (id) =>
    db.prepare("SELECT * FROM users WHERE id = ?").get(id);
