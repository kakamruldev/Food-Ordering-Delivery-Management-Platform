import { Result } from "pg";
import { Request, Response } from "express"
import { restaurantService } from "../restaurants/restaurant.service"
import sendResponse from "../../utils/sendResponse"
import { addressService } from "./address.service"

const createAddress = async (req: Request, res: Response) => {
    try {
        const result = await addressService.createAddressIntoDB(req.body, req.user!.id)
        sendResponse(res, {
            statusCode: 201,
            success: true,
            message: "Address created successfully!",
            data: result
        })

    } catch (error: any) {
        sendResponse(res, {
            statusCode: 400,
            success: false,
            message: "Failed to create address",
            error: error.message
        })
    }
}
const getAddress = async (req: Request, res: Response) => {
    try {
        const result = await addressService.getAddressIntoDB()
        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Addresses retrieved successfully!",
            data: result
        })

    } catch (error: any) {
        sendResponse(res, {
            statusCode: 500,
            success: false,
            message: "Failed to retrieve addresses!",
            error: error.message
        })

    }
}
const getAddressById = async (req: Request, res: Response) => {
    try {
        const { id } = req.params
        const result = await addressService.getAddressByIdIntoDB(id as string)
        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Addresses retrieved successfully!",
            data: result
        })

    } catch (error: any) {
        sendResponse(res, {
            statusCode: 500,
            success: false,
            message: "Failed to retrieve addresses!",
            error: error.message
        })

    }

}
const updateAddress = async (req: Request, res: Response) => {
    try {
        const { id } = req.params
        const result = await addressService.updateAddressIntoDB(req.body, id as string)
        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Addresses updated successfully!",
            data: result
        })

    } catch (error: any) {
        sendResponse(res, {
            statusCode: 400,
            success: false,
            message: "Failed to update address!",
            error: error.message
        })

    }
}
const deleteAddress = async (req: Request, res: Response) => {
    try {
        const { id } = req.params
        const result = await addressService.deleteAddressIntoDB(id as string)
        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Addresses Delete successfully!",
            data: result
        })

    } catch (error: any) {
        sendResponse(res, {
            statusCode: 400,
            success: false,
            message: "Failed to Delete address!",
            error: error.message
        })

    }
}
const defaultAddress = async (req: Request, res: Response) => {
    try {
        const { id } = req.params
        const result = await addressService.defaultAddressIntoDB(
            id as string,
            req.user!.id
        );
        sendResponse(res, {
            statusCode: 200,
            success: true,
            message: "Default address set successfully!",
            data: result
        })
    } catch (error: any) {
        sendResponse(res, {
            statusCode: 400,
            success: false,
            message: "Failed to set default address!",
            error: error.message
        })
    }
};

export const addressController = {
    createAddress,
    getAddress,
    getAddressById,
    updateAddress,
    deleteAddress,
    defaultAddress
}