import  mongoose from "mongoose";
function connectDB(){
    mongoose.connect("mongodb://127.0.0.1:27017/Assigment-9").then(()=>{
        console.log("connected to database");
    })
    .catch(err=>{
        console.log("failed to connect",err);
    })

}
export {connectDB};