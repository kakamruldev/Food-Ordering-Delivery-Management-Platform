import { Request, Response } from "express";
import crypto from "crypto"
import { paymentService } from "./payment.service";



const createPayment = async(req: Request, res: Response) => {
  try {
    const { order_id,user_id, payment_method } = req.body;
    const result = await paymentService.createPaymentIntoDB(order_id,user_id,payment_method)
    res.status(201).json({
      success: true,
      message: "Payment created successfully",
      data: result
    });
  } catch (error:any) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
};
const getPaymentDetails = (req: Request, res: Response) => {};
const getOrderPaymentHistory = (req: Request, res: Response) => {};

const paymentWebhook = (req: Request, res: Response) => {};

export const paymentController = {
  createPayment,
  getPaymentDetails,
  getOrderPaymentHistory,
  paymentWebhook,
};
