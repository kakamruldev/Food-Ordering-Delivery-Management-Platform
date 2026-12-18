import Router from "express";
import { deliveryController } from "./agent.controller";
const route = Router();

route.get("/deliveries/profile", deliveryController.getDeliveryProfile);
route.patch("/deliveries/profile", deliveryController.updateDeliveryAvailability);
route.patch("/deliveries/availability", deliveryController.updateDeliveryAvailability);
route.get("/deliveries/available", deliveryController.getDeliveryAvailability);
route.get("/deliveries/my", deliveryController.getMyDelivery);
route.post("/deliveries/:id/accept", deliveryController.createDeliveryAcceptById);
route.patch("/deliveries/:id/status", deliveryController.updateDeliveryStatusById);
route.patch("/deliveries/:id/location", deliveryController.updateDeliveryLocationById);
route.get("/deliveries/:id/location", deliveryController.getDeliveryLocationById);
route.post("/deliveries/:orderId/assign", deliveryController.createDeliveryByOrderId);
route.get("/admin/delivery-agents", deliveryController.getDeliveryAgents);
route.patch("/admin/delivery-agents/:id/approve", deliveryController.updateAgentApprovedById);

export const deliveryAgent = route;
