import {DBrepository} from "../../db.reprository.js";
import User from "./User.model.js";

class UserRepository extends DBrepository {
  constructor() {
    super(User);
  }
}
export const userRepository = new UserRepository();
