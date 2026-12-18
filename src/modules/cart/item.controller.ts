import { Request, Response } from "express";
import { CartService } from "./item.service";
import sendResponse from "../../utils/sendResponse";

const addItemToCart = async (req: Request, res: Response) => {
  try {
    const customerId = req.user!.id;

    const result = await CartService.addItemToCartIntoDB(
      req.body,
      customerId
    );

    sendResponse(res, {
      statusCode: 201,
      success: true,
      message: "Item Added To Cart Successfully!",
      data: result,
    });
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 400,
      success: false,
      message: error.message,
      data: null,
    });
  }
};

export { addItemToCart };

const getCart = async (req: Request, res: Response) => {
  try {
    const result = await CartService.getCartFromDB(req.user!.id);

    return res.status(200).json({
      success: true,
      message: result ? "Cart retrieved successfully" : "Your cart is empty",
      data: result,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to retrieve cart",
    });
  }
};

const updateCartItem = async (req: Request, res: Response) => {
  try {
    const { quantity } = req.body;

    if (!Number.isInteger(quantity) || quantity < 1) {
      return res.status(400).json({
        success: false,
        message: "Quantity must be a positive integer",
      });
    }

    const result = await CartService.updateCartItemIntoDB(
      req.user!.id,
      req.params.id as string,
      quantity as number,
    );

    return res.status(200).json({
      success: true,
      message: "Cart item updated successfully",
      data: result,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to update cart item",
    });
  }
};

const removeCartItem = async (req: Request, res: Response) => {
  try {
    const result = await CartService.removeCartItemFromDB(
      req.user!.id,
      req.params.id as string,
    );

    return res.status(200).json({
      success: true,
      message: "Cart item removed successfully",
      data: result,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to remove cart item",
    });
  }
};

const clearCart = async (req: Request, res: Response) => {
  try {
    const result = await CartService.clearCartFromDB(req.user!.id);

    return res.status(200).json({
      success: true,
      message: "Cart cleared successfully",
      data: result,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message || "Failed to clear cart",
    });
  }
};

export const CartController = {
  addItemToCart,
  getCart,
  updateCartItem,
  removeCartItem,
  clearCart,
};
