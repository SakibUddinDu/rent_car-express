import { Request, Response } from "express";
import { vehicleService } from "./vehicle.service";

const createVehicle = async (req: Request, res: Response) => {
  console.log("req.body", req.body);
  try {
    const result = await vehicleService.createVehicleToDB(req.body);
    return res.status(201).json({
      success: true,
      message: "Vehicle created successfully",
      data: result,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getAllVehicles = async (req: Request, res: Response) => {
  try {
    const result = await vehicleService.getAllVehiclesFromDb();
    if (result.rows.length === 0) {
      return res.status(200).json({
        success: true,
        message: "No vehicles found",
        data: [],
      });
    }

    res.status(200).json({
      success: true,
      message: "Vehicles retrieved successfully",
      data: result.rows,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
      datails: err,
    });
  }
};

const getSingleVehicle = async (req: Request, res: Response) => {
  // Implementation for getting a single vehicle by ID
  const vehicleId = req.params.vehicleId;
  if (!vehicleId) {
    return res.status(400).json({
      success: false,
      message: "vehicleId is required in URL",
    });
  }

  try {
    console.log("vehicleId", vehicleId);
    // Logic to fetch vehicle by vehicleId from the database
    const vehicle = await vehicleService.getSingleVehicleFromDb(
      vehicleId as string
    );
    res.status(200).json({
      success: true,
      message: `Vehicle with ID ${vehicleId} retrieved successfully`,
      data: vehicle,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
      details: err,
    });
  }
};

const updateVehicle = async (req: Request, res: Response) => {
  const vehicleId = req.params.vehicleId;
  if (!vehicleId) {
    return res.status(400).json({
      success: false,
      message: "vehicleId is required in URL",
    });
  }
  try {
    // Logic to update vehicle by vehicleId in the database
    const result = await vehicleService.updateVehicleInDb(vehicleId, req.body);
    res.status(200).json({
      success: true,
      message: `Vehicle with ID ${vehicleId} updated successfully`,
      data: result,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
      details: err,
    });
  }
};
const deleteVehicle = async (req: Request, res: Response) => {
  // Implementation for deleting a vehicle by ID
  const vehicleId = req.params.vehicleId;
  if (!vehicleId) {
    return res.status(400).json({
      success: false,
      message: "vehicleId is required in URL",
    });
  }
  try {
    // Logic to delete vehicle by vehicleId from the database
   await vehicleService.deleteVehicleFromDb(vehicleId);
    res.status(200).json({
      success: true,
      message: `Vehicle with ID ${vehicleId} deleted successfully`,
    });
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
      details: err,
    });
  }
};

export const vehicleController = {
  createVehicle,
  getAllVehicles,
  getSingleVehicle,
  updateVehicle,
  deleteVehicle,
};
