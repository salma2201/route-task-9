import jwt from "jsonwebtoken";

const JWT_SECRET = "secretKey"; 

const authMiddleware = (req, res, next) => {
  try {

    const token = req.headers.authorization;

    if (!token) {
      return res.status(401).json({
        message: "Token required"
      });
    }

    const decoded = jwt.verify(
      token,
      JWT_SECRET
    );
    req.userId = decoded.userId;


    next();

  } catch (err) {

    return res.status(401).json({
      message: "Invalid token"
    });

  }
};

export default authMiddleware;