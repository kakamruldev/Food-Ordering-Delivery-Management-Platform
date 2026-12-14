import { USER_ROLE } from './../../types.ts/index';
import Router from "express";
import { restaurantController } from "./restaurant.controller";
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
// PATCH /api/v1/restaurants/:id/status
router.patch("/restaurants/:id/status", auth(USER_ROLE.restaurant_owner), restaurantController.restaurantStatus)
// PATCH /api/v1/admin/restaurants/:id/approve
router.patch("/admin/restaurants/:id/approve", auth(USER_ROLE.admin), restaurantController.restaurantAdminApproved)
// PATCH /api/v1/admin/restaurants/:id/reject
router.patch("/admin/restaurants/:id/reject", auth(USER_ROLE.admin), restaurantController.restaurantAdminReject)


export const restaurantRouter = router;
