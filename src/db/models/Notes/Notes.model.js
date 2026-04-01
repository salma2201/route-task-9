import { Schema, model } from "mongoose";

const NotesSchema = new Schema({
  title: {
    type: String,
    required: true,
    trim: true,
    validate: {
      validator: function (value) {
        return value !== value.toUpperCase();
      },
      message: "Title must not be entirely uppercase",
    },
  },
  content: {
    type: String,
    required: true,
  },
  userId: {
    type: Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },
}, { timestamps: true });

const Notes = model("Notes", NotesSchema);
export default Notes;