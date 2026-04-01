import {model,Schema} from 'mongoose';
import mongoose from 'mongoose';

const UserSchema= new Schema({
    name:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true
    },
    Phone:{
        type:String,
        required:true
    },
    age:{
        type:Number,
        minlength:18,
        maxlength:60
    }
})
const User=model('User',UserSchema);
export default User;