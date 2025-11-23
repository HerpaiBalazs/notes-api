import Database from "better-sqlite3";
import path from "path";

const __dirname = path.resolve();
const db = new Database(path.join(__dirname, "notes.sqlite"));
db.pragma("foreign_keys = ON");

export default db;
