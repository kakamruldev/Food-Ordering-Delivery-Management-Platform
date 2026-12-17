import Router from "express";
import { USER_ROLE } from "../../types.ts/index";
import { itemController } from "./menu_item.controller";
import auth from "../../middlewares/auth";

const router = Router();

router.post('/restaurants/:restaurantId/menu', auth(USER_ROLE.restaurant_owner), itemController.createMenuItem);
router.get('/restaurants/:restaurantId/menu', itemController.getMenuItemsByRestaurantId);
router.get('/menu/:id', itemController.getMenuItemById);
router.patch('/menu/:id', auth(USER_ROLE.restaurant_owner), itemController.updateMenuItem);
router.delete('/menu/:id', auth(USER_ROLE.restaurant_owner), itemController.deleteMenuItem);

export const categoryRouter = router;