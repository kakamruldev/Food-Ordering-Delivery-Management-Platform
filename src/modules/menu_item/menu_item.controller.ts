import { Request, Response } from "express";
import sendResponse from "../../utils/sendResponse";
import { categoryService } from "./menu_item.service";

const createMenuItem = async (req: Request, res: Response) => {
    try {
        const restaurantId = req.params.restaurantId;
        req.body.restaurantId = restaurantId;
        console.log("req.body:", req.body);
        const result = await categoryService.createMenuItemIntoDB(req.body);
        sendResponse(res, {
            statusCode: 201,
            success: true,
            message: "Menu Item Created Successfully!",
            data: result
        });
    } catch (error: any) {
        sendResponse(res, {
            statusCode: 500,
            success: false,
            message: "Internal Server Error",
            error: error.message
        })
    }
}

const getMenuItemsByRestaurantId = async (req: Request, res: Response) => {
    try {
        const restaurantId = req.params.restaurantId as string;
        console.log("restaurantId:", restaurantId);
        const result = await categoryService.getMenuItemsByRestaurantIdFromDB(restaurantId);
        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Menu Items fetched successfully!",
            data: result
        });
    } catch (error: any) {
        sendResponse(res, {
            statusCode: 500,
            success: false,
            message: "Internal Server Error",
            error: error.message
        })
    }
}

const getMenuItemById = async (req: Request, res: Response) => {
    try {
        const id = req.params.id as string;
        const result = await categoryService.getMenuItemByIdFromDB(id);
        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Category fetched successfully!",
            data: result
        });
    } catch (error: any) {
        sendResponse(res, {
            statusCode: 500,
            success: false,
            message: "Internal Server Error",
            error: error.message
        })
    }
}

const updateMenuItem = async (req: Request, res: Response) => {
    try {
        const itemId = req.params.id as string;
        const ownerId = req.user?.id as string;
        const result = await categoryService.updateMenuItemIntoDB(ownerId, itemId, req.body);
        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Category updated successfully!",
            data: result
        });
    } catch (error: any) {
        sendResponse(res, {
            statusCode: 500,
            success: false,
            message: "Internal Server Error",
            error: error.message
        })
    }
}

const deleteMenuItem = async (req: Request, res: Response) => {
    try {
        const id = req.params.id as string;
        const result = await categoryService.deleteMenuItemFromDB(id);
        sendResponse(res, {
            statusCode: 201,
            success: true,
            message: "Category Created Successfully!",
            data: result
        });
    } catch (error: any) {
        sendResponse(res, {
            statusCode: 500,
            success: false,
            message: "Internal Server Error",
            error: error.message
        })
    }
}


export const itemController = {
    createMenuItem,
    getMenuItemsByRestaurantId,
    getMenuItemById,
    updateMenuItem,
    deleteMenuItem
}