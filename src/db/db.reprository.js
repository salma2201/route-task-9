
import  User  from './models/User/User.model.js';
import Notes from "./models/Notes/Notes.model.js"

export class DBrepository {
  Model;
  constructor(model) {
    this.Model = model;
  }
  async create(item) {
    const doc = new this.Model(item);
    return await doc.save();
  }

  async update(filter, update, options = {}) {
   return await this.Model.findOneAndUpdate(filter, update, options,{ new: true });
  }
  async updateMany(filter, update, options = {}) {
    return await this.Model.updateMany(
      filter,
      update,
      options
    );
  }
  
  async getOne(filter, projection = {}, options = {}) {
    return await this.Model.findOne(filter, projection, options);
  }
  
  async getAll(filter = {}, projection = "", options = {}) {

  let query = this.Model.find(
    filter,
    projection
  );

  if (options.populate) {
    query = query.populate(options.populate);
  }

  if (options.sort) {
    query = query.sort(options.sort);
  }

  if (options.limit) {
    query = query.limit(options.limit);
  }

  if (options.skip) {
    query = query.skip(options.skip);
  }

  return await query;
}
  async getById(id, projection = {}) {
    return await this.Model.findById(id, projection);
  }
  async deleteOneAndReturn(filter) {
  return await this.Model.findOneAndDelete(filter);
}
  async delete(filter) {
   return await this.Model.deleteOne(filter);
  }
  async deleteMany(filter = {}) {
  return await this.Model.deleteMany(filter);
}
}

const userRepository = new DBrepository(User);
const notesRepository = new DBrepository(Notes);