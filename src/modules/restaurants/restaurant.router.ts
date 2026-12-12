import Router from "express";
import { restaurantController } from "./restaurant.controller";
import {USER_ROLE} from "../../types.ts"
import auth from "../../middlewares/auth";
const router = Router();
// POST /api/v1/restaurants
router.post("/restaurants",auth(USER_ROLE.restaurant_owner), restaurantController.CreateRestaurant)
// GET /api/v1/restaurants
router.get("/restaurants",restaurantController.getRestaurant)
// GET /api/v1/restaurants/:id
router.get("/restaurants/:id",restaurantController.getRestaurantById)
export const restaurantRouter = router;
