import { userRepository } from "../../db/models/User/User.repository.js";

const CheckUser = async (filter) => {
  return await userRepository.getOne(filter);
};


const CreateUser = async (data) => {
  return await userRepository.create(data);
};
const UpdateUser = async (filter, data) => {
  return await userRepository.update(filter, data);
};
const DeleteUser = async (filter) => {
  return await userRepository.delete(filter);
};
const GetUserById = async (userId) => {
  return await userRepository.getOne({ _id: userId });
};


export { CheckUser, CreateUser, UpdateUser, DeleteUser, GetUserById };