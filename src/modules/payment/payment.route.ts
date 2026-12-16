import { Router } from "express";
import { paymentController } from "./payment.controller";

const route = Router();

route.post("/payments", paymentController.createPayment);
route.get("/payments/:id", paymentController.getPaymentDetails);
route.get("/orders/:orderId/payments", paymentController.getOrderPaymentHistory,);
route.post("/payments/webhook", paymentController.paymentWebhook);

export const paymentRouter = route;
