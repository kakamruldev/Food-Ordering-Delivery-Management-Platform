import express, { Application, Request, Response } from "express";
import { userRouter } from "./modules/users/users.route";
import { authRouter } from "./modules/auth/auth.router";
import { restaurantRouter } from "./modules/restaurants/restaurant.router";
import { addressRouter } from "./modules/address/address.router";
import { categoryRouter } from "./modules/menu_category/menu_category.route";
const app: Application = express();


app.use(express.json())
app.get("/", (req: Request, res: Response) => {
  console.log("Find Request!");
  res.status(200).json({
    status: true,
    message: "Find Request successfully!",
  });
});

app.use("/api/v1", userRouter);
app.use("/api/v1", authRouter)
app.use("/api/v1", restaurantRouter)
app.use("/api/v1", addressRouter)
app.use("/api/v1",authRouter)
app.use("/api/v1",restaurantRouter)
app.use("/api/v1", categoryRouter);

export default app;
