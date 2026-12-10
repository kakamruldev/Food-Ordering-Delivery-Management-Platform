import express, { Application, Request, Response } from "express";
import { userRouter } from "./modules/users/users.route";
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

export default app;
