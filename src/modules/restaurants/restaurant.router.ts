import Router from "express";
import { restaurantController } from "./restaurant.controller";
import {USER_ROLE} from "../../types.ts"
import auth from "../../middlewares/auth";
const router = Router();
// POST /api/v1/restaurants
router.post("/restaurants",auth(USER_ROLE.restaurant_owner), restaurantController.CreateRestaurant)

export const restaurantRouter = router;
