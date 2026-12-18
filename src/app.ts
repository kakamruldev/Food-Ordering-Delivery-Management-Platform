import express, { Application, Request, Response } from "express";
import { userRouter } from "./modules/users/users.route";
import { authRouter } from "./modules/auth/auth.route";
import { restaurantRouter } from "./modules/restaurants/restaurant.route";
import { addressRouter } from "./modules/address/address.route";
import { categoryRouter } from "./modules/menu_category/menu_category.route";
import { cartsItemRoute } from "./modules/cart/item.route";
import { paymentRouter } from "./modules/payment/payment.route";
import { menuItemRouter } from "./modules/menu_item/menu_item.route";
import { reviewRouter } from "./modules/review/review.route";
import { deliveryAgent } from "./modules/delivery_agent/agent.router";
const app: Application = express();

app.use(express.json());
app.get("/", (req: Request, res: Response) => {
  console.log("Find Request!");
  res.status(200).json({
    status: true,
    message: "Find Request successfully!",
  });
});

app.use("/api/v1", userRouter);
app.use("/api/v1", authRouter);
app.use("/api/v1", restaurantRouter);
app.use("/api/v1", addressRouter);
app.use("/api/v1", authRouter);
app.use("/api/v1", restaurantRouter);
app.use("/api/v1", categoryRouter);
app.use("/api/v1", menuItemRouter);
app.use("/api/v1/cart", cartsItemRoute);
app.use("/api/v1", paymentRouter);
app.use("/api/v1", deliveryAgent);
app.use("/api/v1", reviewRouter);

export default app;
