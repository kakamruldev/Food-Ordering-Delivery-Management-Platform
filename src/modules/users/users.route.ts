import Router from "express"
import { userController } from "./users.controller";


const router = Router()
// GET api/v1/auth/register
router.post("/auth/register",userController.createUser)

export const userRouter = router