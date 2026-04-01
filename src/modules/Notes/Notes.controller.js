import { Router } from "express";
import authMiddleware from "../../MiddleWare/middleware.js";
import {
  CreateNote,
  UpdateNoteById,
  ReplaceNote,
  UpdateAllNotesTitle,
  DeleteNoteById,
  GetPaginatedNotes,
  GetNoteByitsId,
  GetUserNotesWithUserInfo,
  GetNotesWithUserAggregation,
  DeleteAllUserNotes,
} from "./Notes.service.js";

const router = Router();

router.post("/create", authMiddleware, async (req, res, next) => {
  try {
    const userId = req.userId; // from token
    const data = req.body;

    // must be an object
    const newNote = await CreateNote(userId, data);

    res.status(201).json({
      message: "Note created successfully",
      note: newNote,
    });
  } catch (err) {
    next(err);
  }
});
router.patch("/:id", authMiddleware, async (req, res, next) => {
  try {
    const noteId = req.params.id;
    const userId = req.userId;
    const data = req.body;

    const updatedNote = await UpdateNoteById(noteId, userId, data);

    res.status(200).json({
      message: "Note updated successfully",
      note: updatedNote,
    });
  } catch (err) {
    next(err);
  }
});
router.put("/replace/:id", authMiddleware, async (req, res, next) => {
  try {
    const noteId = req.params.id;
    const userId = req.userId;
    const data = req.body;
    data.userId = userId;
    const replacedNote = await ReplaceNote(noteId, userId, data);

    res.status(200).json({
      message: "Note replaced successfully",
      note: replacedNote,
    });
  } catch (err) {
    next(err);
  }
});
router.patch("/update-title/:id", authMiddleware, async (req, res, next) => {
  try {
    const userId = req.userId;
    const { newTitle } = req.body;
    const result = await UpdateAllNotesTitle(userId, newTitle);
    res.status(200).json({
      message: "All titles updated",
      modifiedCount: result.modifiedCount,
    });
  } catch (err) {
    next(err);
  }
});
router.delete("/:id", authMiddleware, async (req, res, next) => {
  try {
    const noteId = req.params.id;
    const userId = req.userId;
    const deletedNote = await DeleteNoteById(noteId, userId);

    res.status(200).json({
      message: "Note deleted successfully",
      note: deletedNote,
    });
  } catch (err) {
    next(err);
  }
});
router.get("/paginate-sort", authMiddleware, async (req, res, next) => {
  try {
    const userId = req.userId;

    let { page, limit } = req.query;

    page = parseInt(page) || 1;
    limit = parseInt(limit) || 5;

    const notes = await GetPaginatedNotes(userId, page, limit);

    res.status(200).json({
      message: "Notes retrieved successfully",
      page,
      limit,
      notes,
    });
  } catch (err) {
    next(err);
  }
});
router.get("/:id", authMiddleware, async (req, res, next) => {
  try {
    const userId = req.userId;
    const noteId = req.params.id;

    const note = await GetNoteByitsId(noteId, userId);

    res.status(200).json({
      message: "Note retrieved successfully",
      note,
    });
  } catch (err) {
    next(err);
  }
});
router.get("/notes-with-user/:id", authMiddleware, async (req, res, next) => {
  try {
    const userId = req.userId;

    const notes = await GetUserNotesWithUserInfo(userId);

    res.status(200).json({
      message: "Notes retrieved successfully",
      notes,
    });
  } catch (err) {
    next(err);
  }
});
router.get("/notes-aggregation/:id", authMiddleware, async (req, res, next) => {
  try {
    const userId = req.userId;
    const { title } = req.query;
    const notes = await GetNotesWithUserAggregation(userId, title);
    res.status(200).json({
      message: "Notes retrieved successfully",
      notes,
    });
  } catch (err) {
    next(err);
  }
});
router.delete("/delete-all/:id", authMiddleware, async (req, res, next) => {
  try {
    const userId = req.userId;

    const result = await DeleteAllUserNotes(userId);

    res.status(200).json({
      message: "All notes deleted successfully",
      deletedCount: result.deletedCount,
    });
  } catch (err) {
    next(err);
  }
});

export default router;
