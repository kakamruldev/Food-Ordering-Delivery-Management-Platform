
import { Router } from "express";
import auth from "../../middlewares/auth";
import { USER_ROLE } from "../../types.ts";
import { CartController } from "./item.controller";

const router = Router();
// /api/v1/cart
router.post("/items", auth(USER_ROLE.customer), CartController.addItemToCart);
router.get("/", auth(USER_ROLE.customer), CartController.getCart);
router.patch("/items/:id", auth(USER_ROLE.customer), CartController.updateCartItem);
router.delete("/items/:id", auth(USER_ROLE.customer), CartController.removeCartItem);
router.delete("/", auth(USER_ROLE.customer), CartController.clearCart);

export const cartsItemRoute = router;
