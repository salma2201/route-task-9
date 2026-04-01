import { Router } from "express";
import { CheckUser, CreateUser, UpdateUser,DeleteUser,GetUserById } from "./User.service.js";
import authMiddleware from "../../MiddleWare/middleware.js"
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
const router = Router();
const JWT_SECRET = "secretKey";

router.post("/signup", async (req, res, next) => {
  try {
    const { name, email, Phone, password, age } = req.body;

    const UserExists = await CheckUser({
      $or: [{ email: email }, { Phone: Phone }],
    });

    if (UserExists) {
      return res.status(409).json({
        message: "User already exists",
      });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const encryptedPhone = Buffer.from(Phone).toString("base64");

    const newUser = await CreateUser({
      name,
      email,
      Phone: encryptedPhone,
      password: hashedPassword,
      age,
    });

    res.status(201).json({
      message: "User created successfully",
      data: newUser,
    });
  } catch (error) {
    next(error);
  }

  const passwordMatch = await bcrypt.compare(password, user.password);
  if (!passwordMatch) {
    return res.status(401).json({ message: "Invalid email or password" });
  }
  const token = jwt.sign({ userId: user._id }, JWT_SECRET, { expiresIn: "1h" });
  res.status(200).json({ token, message: "Login successful" });
});

router.post("/login", async (req, res, next) => {
  try {
    const { email, password } = req.body;

    const user = await CheckUser({ email });

    if (!user) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }

    const match = await bcrypt.compare(password, user.password);
    if (!match) {
      return res.status(401).json({
        message: "Invalid email or password",
      });
    }
    const token = jwt.sign({ userId: user._id }, JWT_SECRET, {
      expiresIn: "1h",
    });

    res.status(200).json({
      message: "Login successful",
      token,
    });
  } catch (err) {
    next(err);
  }
});
router.patch(
  "/update",authMiddleware,async (req, res, next) => {
    try {
      const userId = req.userId;
      const data = req.body;

     
      if (data.password) {
        return res.status(400).json({
          message: "Password update not allowed",
        });
      }

      
      if (data.email) {

        const emailExists = await CheckUser({
          email: data.email,
        });

        if (emailExists) {
          return res.status(409).json({
            message: "Email already exists",
          });
        }
      }

  
      await UpdateUser(
        { _id: userId },
        data
      );

      res.status(200).json({
        message: "User updated successfully",
      });

    } catch (err) {
      next(err);
    }
  }
);
router.delete(
  "/delete",
  authMiddleware,
  async (req, res, next) => {

    try {


      const userId = req.userId;


      await DeleteUser({
        _id: userId
      });

      res.status(200).json({
        message: "User deleted successfully"
      });

    } catch (err) {

      next(err);

    }

  }
);
router.get(
  "/user",
  authMiddleware,
  async (req, res, next) => {
    try {
    
      const userId = req.userId;

     
      const user = await GetUserById(userId);

      if (!user) {
        return res.status(404).json({
          message: "User not found"
        });
      }


      const { password, ...userData } = user._doc;
      res.status(200).json(userData);

    } catch (err) {
      next(err);
    }
  }
);
export default router;
