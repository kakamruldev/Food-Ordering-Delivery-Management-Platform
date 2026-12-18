import { Router } from "express";
import { reviewController } from "./review.controller";
const router = Router();

router.post("/orders/:orderId/reviews", reviewController.createOrderReviewByOrderId)
router.get("/restaurants/:restaurantId/reviews", reviewController.getRestaurantsReviewsByRestaurantId)
router.patch("/reviews/:id", reviewController.updateReviewById)
router.delete("/reviews/:id", reviewController.deleteReviewById)

export const reviewRouter = router;  