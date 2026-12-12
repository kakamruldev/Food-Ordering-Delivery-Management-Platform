import { Request, Response } from "express";
import { userService } from "./users.service";
import { Result } from "pg";
import sendResponse from "../../utils/sendResponse";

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
    const result = await userService.GetUserProfileIntoDB(req.user!.id);
    res.status(200).json({
      status: true,
      message: "User Profile Retrieved Successfully",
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
const patchUserProfile = async(req:Request,res:Response)=>{
  try {
    const result = await userService.patchUserProfileIntoDB(req.body,req.user!.id)
    sendResponse(res,{
      statusCode:200,
      success:true,
      message:"Profile Update Successfully!",
      data : result
    })
  } catch (error:any) {
   const statusCode = error.statusCode||400
    sendResponse(res,{
      statusCode,
      success:false,
      message:error.message,
      
    })
  }

}

export const userController = { createUser, getUserProfile,patchUserProfile };
