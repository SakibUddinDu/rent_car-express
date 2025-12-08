import { Request, Response } from "express";
import { authServices } from "./auth.service";

const signInUser = async (req: Request, res: Response) => {
  const { email, password } = req.body;
  try {
    const result = await authServices.signInUserIntoDB(email, password)
    return res.status(200).json({
      success: true,
      message: "Login successful",
      data: result,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
}

export const authController = {
  signInUser
}