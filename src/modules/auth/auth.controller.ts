import { Request, Response } from "express";
import { pool } from "../../database/db";
import { authService } from "./auth.service";
import sendResponse from "../../utils/sendResponse";

const loginAuth = async(req: Request, res: Response) => {
    
    try {
    const result = await authService.loginAuthIntoDB(req.body)
    sendResponse(res, {
     statusCode: 201,
      success: true,
      message: "User Login Successfully!",
      data:result
    });
  } catch (error: any) {
    const statusCode = error.statusCode || 400
    sendResponse(res, {
      statusCode,
      success: false,
      message: error.message || "Validation Error",
    });
  }
};

export const authController = { loginAuth };
