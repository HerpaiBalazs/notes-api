import db from "../database.js";

db.prepare(`
CREATE TABLE IF NOT EXISTS notes (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id INTEGER,
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    is_public INTEGER DEFAULT 0,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
)
`).run();

export const getPublicNotes = () =>
    db.prepare("SELECT notes.*, users.username FROM notes JOIN users ON notes.user_id = users.id WHERE is_public = 1").all();

export const getNotesByUser = (userId) =>
    db.prepare("SELECT * FROM notes WHERE user_id = ?").all(userId);

export const createNote = (userId, title, content, isPublic=0) =>
    db.prepare("INSERT INTO notes (user_id, title, content, is_public) VALUES (?, ?, ?, ?)")
      .run(userId, title, content, isPublic);

export const updateNote = (id, title, content, isPublic) =>
    db.prepare("UPDATE notes SET title = ?, content = ?, is_public = ? WHERE id = ?")
      .run(title, content, isPublic, id);

export const deleteNote = (id) =>
    db.prepare("DELETE FROM notes WHERE id = ?")
      .run(id);
