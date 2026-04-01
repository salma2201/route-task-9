import {DBrepository} from "../../db.reprository.js";
import Notes from "./Notes.model.js";

class NotesRepository extends DBrepository {
  constructor() {
    super(Notes);
  }
}
export const notesRepository = new NotesRepository();