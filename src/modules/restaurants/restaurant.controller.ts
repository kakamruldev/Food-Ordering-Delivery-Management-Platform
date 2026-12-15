import { Request, Response } from "express";
import sendResponse from "../../utils/sendResponse";
import { restaurantRouter } from "./restaurant.router";
import { restaurantService } from "./restaurant.service";

const CreateRestaurant = async (req: Request, res: Response) => {
  try {
    const result = await restaurantService.createRestaurantIntoDB(
      req.body,
      req.user!.id,
    );
    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Created Restaurant successfully!",
      data: result,
    });
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 401,
      success: false,
      message: "Unauthorized",
      error: error.message,
    });
  }
};
const getRestaurant = async (req: Request, res: Response) => {
  try {
    const result = await restaurantService.getRestaurantIntoDB();
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Get Resturant Successfully!",
      data: result,
    });
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 404,
      success: false,
      message: "Resource not found!",
      error: error.message,
    });
  }
};
const getRestaurantById = async (req: Request, res: Response) => {
  try {
    const id = req.params;
    const result = await restaurantService.getRestaurantByIdIntoDB(id);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Get Resturant Successfully!",
      data: result,
    });
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 404,
      success: false,
      message: "Resource not found!",
      error: error.message,
    });
  }
};
const updateRestaurant = async (req: Request, res: Response) => {
  const { id } = req.params
  try {
    const result = await restaurantService.updateRestaurantIntoDB(id as string, req.body)
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Updated Succesfully!",
      data: result
    })
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 400,
      success: false,
      message: "Invalid Id!",
      error: error,
    });

  }
}
const deleteRestaurant = async (req: Request, res: Response) => {
  try {
    const id = req.params;
    const result = await restaurantService.deleteRestaurantIntoDB(id);

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Deleted Successfully!",
      data: result,
    });
  } catch (error) {
    sendResponse(res, {
      statusCode: 400,
      success: false,
      message: "Invalid Id!",
      error: error,
    });
  }
};
const restaurantStatus = async (req: Request, res: Response) => {
  const { id } = req.params
  try {
    const result = await restaurantService.restaurantStatusIntoDB(req.body, id as string)
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Restaurant Status Active!",
      data: result
    })

  } catch (error: any) {
    const statusCode = error.statusCode ?? 500
    sendResponse(res, {
      statusCode: statusCode,
      success: false,
      message: "Internal Server Error!",
      error: error.message
    })


  }
}
const restaurantAdminApproved = async (req: Request, res: Response) => {
  try {
    const { id } = req.params
    const result = await restaurantService.restaurantAdminApprovedIntoDB(req.body, id as string)
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: " Admin Approved!",
      data: result
    })

  } catch (error: any) {
    sendResponse(res, {
      statusCode: 500,
      success: false,
      message: "Internal Server Error",
      error: error.message
    })
  }

}
const restaurantAdminReject = async (req: Request, res: Response) => {
  const { id } = req.params
  const result = await restaurantService.restaurantAdminRejectIntoDB(req.body, id as string)
  try {
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: " Incomplete restaurant information",
      data: result
    })

  } catch (error: any) {
    sendResponse(res, {
      statusCode: 500,
      success: false,
      message: "Internal Server Error",
      error: error.message
    })
  }
}





export const restaurantController = {
  CreateRestaurant,
  getRestaurant,
  getRestaurantById,
  deleteRestaurant,
  updateRestaurant,
  restaurantStatus,
  restaurantAdminApproved,
  restaurantAdminReject
};
