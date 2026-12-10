import Router from "express";
import { authController } from "./auth.controller";

const router = Router();

router.post("/auth/login", authController.loginAuth);

export const authRouter = router;
