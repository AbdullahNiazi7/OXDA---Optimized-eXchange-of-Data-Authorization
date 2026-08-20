import { ZodError } from "zod";
import mongoose from "mongoose";

export const errorHandler = (err, req, res, next) => {
  console.error("ERROR:", err);

  
if (err instanceof ZodError || err.name === "ZodError" || err.issues) {
    return res.status(400).json({
        success: false,
       
        errors: (err.issues || err.errors || []).map(e => ({
            field: e.path.join("."),
            message: e.message,
        })),
    });
}



  if (err instanceof mongoose.Error.ValidationError) {
    return res.status(400).json({
      success: false,
      errors: Object.values(err.errors).map(e => ({
        field: e.path,
        message: e.message,
      })),
    });
  }

  if (err instanceof mongoose.Error.CastError) {
    return res.status(400).json({
      success: false,
      message: `Invalid ${err.path}`,
    });
  }


  if (err.code === 11000) {
    return res.status(409).json({
      success: false,
      message: `Duplicate value for ${Object.keys(err.keyValue)[0]}`,
    });
  }

 
  if (err.name === "JsonWebTokenError") {
    return res.status(401).json({
      success: false,
      message: "Invalid token",
    });
  }

  if (err.name === "TokenExpiredError") {
    return res.status(401).json({
      success: false,
      message: "Token expired",
    });
  }

 
  return res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
};
