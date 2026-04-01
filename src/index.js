import express from "express";
import { connectDB } from "./Db/connection.js";
import { UserRouter,NoteRouter } from "./modules/index.js";
const app = express();
const port = 3000;
connectDB();
app.use(express.json());
app.use("/user", UserRouter);
app.use("/note", NoteRouter);
app.listen(port, () => {
  console.log(`Server is running on port ${port}`);
});
