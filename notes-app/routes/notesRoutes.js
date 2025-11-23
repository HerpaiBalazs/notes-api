import express from "express";
import { createNote, getNotesByUser, getPublicNotes, updateNote, deleteNote } from "../models/notesModel.js";

const router = express.Router();

router.get("/public", (req, res) => {
    const notes = getPublicNotes();
    res.json(notes);
});

router.get("/user/:id", (req, res) => {
    const notes = getNotesByUser(req.params.id);
    res.json(notes);
});

router.post("/", (req, res) => {
    const { userId, title, content, isPublic } = req.body;
    createNote(userId, title, content, isPublic ? 1 : 0);
    res.json({ message: "Note created" });
});

router.put("/:id", (req, res) => {
    const { title, content, isPublic } = req.body;
    updateNote(req.params.id, title, content, isPublic ? 1 : 0);
    res.json({ message: "Note updated" });
});

router.delete("/:id", (req, res) => {
    deleteNote(req.params.id);
    res.json({ message: "Note deleted" });
});

export default router;
