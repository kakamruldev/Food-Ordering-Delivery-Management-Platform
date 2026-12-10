import { Request, Response } from "express";
import sendResponse from "../../utils/sendResponse";
import { restaurantRouter } from "./restaurant.router";
import { restaurantService } from "./restaurant.service";

const CreateRestaurant = async (req: Request, res: Response) => {
  try {
    const result = await restaurantService.createRestaurantIntoDB(req.body, req.user!.id);
    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Created Restaurant successfully!",
      data: result,
    });
  } catch (error:any) {
    sendResponse(res, {
      statusCode: 401,
      success: false,
      message: "Unauthorized",
      error:error.message
    });
  }
};

export const restaurantController = { CreateRestaurant };
