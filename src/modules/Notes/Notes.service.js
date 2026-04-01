import { notesRepository } from "../../db/models/Notes/Notes.repository.js";

const CheckNote = async (filter) => {
  return await notesRepository.getOne(filter);
};

const CreateNote = async (userId, data) => {
  const noteData = { ...data, userId };
  return await notesRepository.create(noteData);
};
const UpdateNoteById = async (noteId, userId, data) => {
  const note = await notesRepository.getOne({ _id: noteId, userId });

  if (!note) {
    throw new Error("Note not found or not authorized");
  }
  await notesRepository.update({ _id: noteId }, data, { new: true });

  return await notesRepository.getOne({ _id: noteId });
};
const DeleteNote = async (filter) => {
  return await notesRepository.delete(filter);
};
const ReplaceNote = async (noteId, userId, data) => {
  const note = await notesRepository.getOne({
    _id: noteId,
    userId,
  });
  if (!note) {
    throw new Error("Note not found or not authorized");
  }
  const updatedNote = await notesRepository.update({ _id: noteId }, data, {
    new: true,
    overwrite: true,
  });
  return updatedNote;
};
const UpdateAllNotesTitle = async (userId, newTitle) => {
  return await notesRepository.updateMany({ userId }, { title: newTitle });
};
const DeleteNoteById = async (noteId, userId) => {
  const deletedNote = await notesRepository.deleteOneAndReturn({
    _id: noteId,
    userId,
  });
  if (!deletedNote) {
    throw new Error("Note not found or not authorized");
  }
  return deletedNote;
};
const GetPaginatedNotes = async (userId, page, limit) => {
  const skip = (page - 1) * limit;

  const notes = await notesRepository.getAll(
    { userId },
    {},
    {
      limit: limit,
      skip: skip,
      sort: { createdAt: -1 },
    },
  );

  return notes;
};
const GetNoteByitsId = async (noteId, userId) => {
  const note = await notesRepository.getOne({ _id: noteId, userId });

  if (!note) {
    throw new Error("no not found");
  }

  return note;
};
const GetUserNotesWithUserInfo = async (userId) => {
  const notes = await notesRepository.getAll(
    { userId },
    "title userId createdAt",
    {
      populate: {
        path: "userId",
        select: "email",
      },
    },
  );

  return notes;
};
const GetNotesWithUserAggregation = async (userId, searchTitle) => {
  const matchStage = {
    userId: userId,
  };

  if (searchTitle) {
    matchStage.title = {
      $regex: searchTitle,
      $options: "i", 
    };
  }

  const notes = await notesRepository.Model.aggregate([
    {
      $match: matchStage,
    },
    {
      $lookup: {
        from: "users",
        localField: "userId",
        foreignField: "_id",
        as: "user",
      },
    },
    {
      $unwind: "$user",
    },
    {
      $project: {
        title: 1,
        content: 1,
        createdAt: 1,

        "user.name": 1,
        "user.email": 1,
      },
    },
  ]);

  return notes;
};
const DeleteAllUserNotes = async (userId) => {

  const result =
    await notesRepository.deleteMany({
      userId
    });

  return result;
};
export {
  CheckNote,
  CreateNote,
  UpdateNoteById,
  DeleteNote,
  ReplaceNote,
  UpdateAllNotesTitle,
  DeleteNoteById,
  GetPaginatedNotes,
  GetNoteByitsId,
  GetUserNotesWithUserInfo,
  GetNotesWithUserAggregation,
  DeleteAllUserNotes
};
