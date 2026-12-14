import Router from "express";
import { restaurantController } from "./restaurant.controller";
import { USER_ROLE } from "../../types.ts"
import auth from "../../middlewares/auth";
const router = Router();
// POST /api/v1/restaurants
router.post("/restaurants", auth(USER_ROLE.restaurant_owner), restaurantController.CreateRestaurant)
// GET /api/v1/restaurants
router.get("/restaurants", restaurantController.getRestaurant)
// GET /api/v1/restaurants/:id
router.get("/restaurants/:id", restaurantController.getRestaurantById)
// PATCH /api/v1/restaurants/:id
router.patch("/restaurants/:id", auth(USER_ROLE.admin, USER_ROLE.restaurant_owner), restaurantController.updateRestaurant)
// DELETE /api/v1/restaurants/:id
router.delete("/restaurants/:id", auth(USER_ROLE.admin, USER_ROLE.restaurant_owner), restaurantController.deleteRestaurant)
// PATCH /restaurants/:id/status
router.patch("/restaurants/:id/status", auth(USER_ROLE.restaurant_owner), restaurantController.restaurantStatus)


export const restaurantRouter = router;
