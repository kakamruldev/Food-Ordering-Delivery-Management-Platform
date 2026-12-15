import { Router } from "express";
import auth from "../../middlewares/auth";
import { USER_ROLE } from "../../types.ts";
import { addressController } from "./address.controller";

const router = Router()

router.post("/addresses", auth(USER_ROLE.customer), addressController.createAddress)
router.get("/addresses", auth(USER_ROLE.customer), addressController.getAddress)
router.get("/addresses/:id", auth(USER_ROLE.customer), addressController.getAddressById)
router.patch("/addresses/:id", auth(USER_ROLE.customer), addressController.updateAddress)
router.delete("/addresses/:id", auth(USER_ROLE.customer), addressController.deleteAddress)
router.patch("/addresses/:id/default", auth(USER_ROLE.customer), addressController.defaultAddress)

export const addressRouter = router