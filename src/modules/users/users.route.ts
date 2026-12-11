import Router from "express";
import { userController } from "./users.controller";
import auth from "../../middlewares/auth";
import { USER_ROLE } from "../../types.ts";

const router = Router();
// POST api/v1/auth/register
router.post("/auth/register", userController.createUser);
// GET api/v1/users/profile
router.get("/users/profile", auth(),userController.getUserProfile);
// PATCH api/v1/users/profile
router.patch("/users/profile",auth(),userController.patchUserProfile);

export const userRouter = router;
