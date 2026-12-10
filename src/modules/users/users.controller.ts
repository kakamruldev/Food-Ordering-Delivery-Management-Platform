import { Request, Response } from "express";
import { userService } from "./users.service";

const createUser = async (req: Request, res: Response) => {
  try {
    const result = await userService.createUserIntoDB(req.body);
    res.status(200).json({
      status: true,
      message: "User Register Successfully!",
      data: result,
    });
  } catch (error: any) {
    res.status(400).json({
      status: false,
      message: "validation Failure!",
      error: error.message,
    });
  }
};
const getUserProfile = async (req: Request, res: Response) => {
  try {
    const result = await userService.GetUserProfileIntoDB();
    res.status(200).json({
      status: true,
      message: "Get user Successfully",
      data: result,
    });
  } catch (error: any) {
    res.status(400).json({
      status: false,
      message: "validation Failure!",
      error: error.message,
    });
  }
};

export const userController = { createUser, getUserProfile };
