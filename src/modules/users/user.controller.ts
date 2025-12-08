import { Request, Response } from "express";
import { userServices } from "./user.service";

const createUser = async (req: Request, res: Response) => {

    try {
        const result = await userServices.createUserIntoDB(req.body)
        return res.status(201).json({
            success: true,
            message: "User registered successfully",
            data: result.rows[0],
        });
    } catch (err: any) {
        return res.status(500).json({
            success: false,
            message: err.message,
        });
    }
}

const getAllUser = async (req: Request, res: Response) => {
  try {
    const result = await userServices.getAllUserIntoDB();
    return res.status(200).json({
      success: true,
      message: "Users retrieved successfully",
      data: result.rows,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const updateUser = async (req: Request, res: Response) => {
  const userId = req.params.userId;
  const updateData = req.body;

  try {
    const result = await userServices.updateUserInDB(userId, updateData);
    return res.status(200).json({
      success: true,
      message: "User updated successfully",
      data: result.rows[0],
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteUser = async (req: Request, res: Response) => {
  const userId = req.params.userId;

  try {
    // Logic to delete user by userId from the database
    await userServices.deleteUserFromDB(userId);
    return res.status(200).json({
      success: true,
      message: `User with ID ${userId} deleted successfully`,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



export const userController = {
  createUser,getAllUser,updateUser,deleteUser
};