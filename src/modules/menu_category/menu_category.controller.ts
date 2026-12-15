import { Request, Response } from "express";
import sendResponse from "../../utils/sendResponse";
import { categoryService } from "./menu_category.service";

const createCategory = async (req: Request, res: Response) => {
    try {
        const restaurantId = req.params.restaurantId;
        req.body.restaurantId = restaurantId;
        const result = await categoryService.createCategoryIntoDB(req.body);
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

const getCategoriesByRestaurantId = async (req: Request, res: Response) => {
    try {
        const restaurantId = req.params.restaurantId as string;
        const result = await categoryService.getCategoriesByRestaurantIdFromDB(restaurantId);
        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Categories fetched successfully!",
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

const getCategoryById = async (req: Request, res: Response) => {
    try {
        const id = req.params.id as string;
        const result = await categoryService.getCategoryByIdFromDB(id);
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

const updateCategory = async (req: Request, res: Response) => {
    try {
        const id = req.params.id as string;
        const result = await categoryService.updateCategoryIntoDB(id, req.body);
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

const deleteCategory = async (req: Request, res: Response) => {
    try {
        const id = req.params.id as string;
        const result = await categoryService.deleteCategoryFromDB(id);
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


export const categoryController = {
    createCategory,
    getCategoriesByRestaurantId,
    getCategoryById,
    updateCategory,
    deleteCategory
}