import jwt from "jsonwebtoken";
import User from "../model/userModel.js";
const protect = async (req, res, next) => {
  let token;

  // Check if authorization header exists
  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    try {
      token = req.headers.authorization.split(" ")[1];

      // Verify token
      const decoded = jwt.verify(token, process.env.JWT_SECRET);

      // Find user by token id
      req.user = await User.findById(decoded.id).select("-password");

      if (!req.user) {
        return res.status(404).json({
          success: false,
          message: "User not found. Please login again."
        });
      }

      next();
    } catch (error) {
      if (error.name === "TokenExpiredError") {
        return res.status(401).json({
          success: false,
          message: "Token has expired. Please login again."
        });
      } else if (error.name === "JsonWebTokenError") {
        return res.status(401).json({
          success: false,
          message: "Invalid token. Please login again."
        });
      } else {
        return res.status(401).json({
          success: false,
          message: "Authentication failed. Please login again."
        });
      }
    }
  } else {
    // No token provided
    return res.status(401).json({
      success: false,
      message: "No token provided. Please login to access this resource."
    });
  }
};

export { protect };