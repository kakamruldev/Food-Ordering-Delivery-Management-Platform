import { Request, Response } from "express";

const createOrderReviewByOrderId = async (req: Request, res: Response) => {};
const getRestaurantsReviewsByRestaurantId = async (req: Request,res: Response,) => {};
const updateReviewById = async (req: Request, res: Response) => {};
const deleteReviewById = async (req: Request, res: Response) => {};


export const reviewController = {
    createOrderReviewByOrderId,
    getRestaurantsReviewsByRestaurantId,
    updateReviewById,
    deleteReviewById,
}