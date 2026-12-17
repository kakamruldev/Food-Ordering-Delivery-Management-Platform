import { Request, Response } from "express";
import sendResponse from "../../utils/sendResponse";
import { itemService } from "./menu_item.service";

const createMenuItem = async (req: Request, res: Response) => {
  try {
    const { restaurantId } = req.params;
    const result = await itemService.createMenuItemIntoDB(
      req.body,
      restaurantId as string,
    );
    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Menu Item Created Successfully!",
      data: result,
    });
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 500,
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const getMenuItemsByRestaurantId = async (req: Request, res: Response) => {
    console.log("dkkdkdk")
  try {
    const { restaurantId } = req.params;
    const result = await itemService.getMenuItemsByRestaurantIdFromDB(
      restaurantId as string,
    );
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Menu Items fetched successfully!",
      data: result,
    });
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 500,
      success: false,
      message: "Internal Server Error",
      error: error,
    });
  }
};

const getMenuItemById = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const result = await itemService.getMenuItemByIdFromDB(id);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Category fetched successfully!",
      data: result,
    });
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 500,
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const updateMenuItem = async (req: Request, res: Response) => {
  try {
    const {id} = req.params
    
    const result = await itemService.updateMenuItemIntoDB(
      req.body,id as string
    );
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Category updated successfully!",
      data: result,
    });
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 500,
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

const deleteMenuItem = async (req: Request, res: Response) => {
  try {
    const id = req.params.id as string;
    const result = await itemService.deleteMenuItemFromDB(id);
    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "Item Deleted Successfully!",
      data: result,
    });
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 500,
      success: false,
      message: "Internal Server Error",
      error: error.message,
    });
  }
};

export const itemController = {
  createMenuItem,
  getMenuItemsByRestaurantId,
  getMenuItemById,
  updateMenuItem,
  deleteMenuItem,
};
