import { Request, Response } from "express";

const getDeliveryProfile = async (req: Request, res: Response) => {};
const updateDeliveryProfile = async (req: Request, res: Response) => {};
const updateDeliveryAvailability = async (req: Request, res: Response) => {};
const getDeliveryAvailability = async (req: Request, res: Response) => {};
const getMyDelivery = async (req: Request, res: Response) => {};
const createDeliveryAcceptById = async (req: Request, res: Response) => {};
const updateDeliveryStatusById = async (req: Request, res: Response) => {};
const updateDeliveryLocationById = async (req: Request, res: Response) => {};
const getDeliveryLocationById = async (req: Request, res: Response) => {};
const createDeliveryByOrderId = async (req: Request, res: Response) => {};
const getDeliveryAgents = async (req: Request, res: Response) => {};
const updateAgentApprovedById = async (req: Request, res: Response) => {};

export const deliveryController = {
  getDeliveryProfile,
  updateDeliveryProfile,
  updateDeliveryAvailability,
  getDeliveryAvailability,
  getMyDelivery,
  createDeliveryAcceptById,
  updateDeliveryStatusById,
  updateDeliveryLocationById,
  getDeliveryLocationById,
  createDeliveryByOrderId,
  getDeliveryAgents,
  updateAgentApprovedById,
};
