import Router from "express";
import { USER_ROLE } from "../../types.ts/index";
import { categoryController } from "./menu_category.controller";
import auth from "../../middlewares/auth";

const router = Router();

router.post('/restaurants/:restaurantId/categories', auth(USER_ROLE.restaurant_owner), categoryController.createCategory);
router.get('/restaurants/:restaurantId/categories', categoryController.getCategoriesByRestaurantId);
router.get('/categories/:id', categoryController.getCategoryById);
router.patch('/categories/:id', auth(USER_ROLE.restaurant_owner), categoryController.updateCategory);
router.delete('/categories/:id', auth(USER_ROLE.restaurant_owner), categoryController.deleteCategory);

export const categoryRouter = router;