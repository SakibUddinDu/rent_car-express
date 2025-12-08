import { JwtPayload } from 'jsonwebtoken';
import { Request, Response } from "express";
import { bookingService } from "./booking.service";

const makeBooking = async (req: Request, res: Response) => {
  console.log("req.body", req.body);
  try {
    const result = await bookingService.makeBookingToDB(req.body);
    return res.status(201).json({
      success: true,
      message: "Booking created successfully",
      data: result,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getAllBookings = async (req: Request, res: Response) => {
  try {
    const user = req.verifiedUser as {
      id: string;
      name: string;
      email: string;
      role: "customer" | "admin";
    };
    const result = await bookingService.getAllBookingsFromDb(user);
    return res.status(200).json({
      message:
        user.role === "admin"
          ? "Bookings retrieved successfully"
          : "Your bookings retrieved successfully",
      data: result,
    });
  } catch (error: any) {
    return res.status(500).json({
      success: false,
      message: error.message || "Failed to retrieve bookings",
    });
  }
};

const updateBooking = async (req: Request, res: Response) => {
  // Implementation for updating a booking by status
    try {
    const bookingId = req.params.bookingId;
    const { status } = req.body;
     if (!status) {
      return res.status(400).json({
        success: false,
        message: "Status is required",
      });
    }

    const updated = await bookingService.updateBookingStatusInDB(
      Number(bookingId),
      status,
      req.verifiedUser as JwtPayload & {
        id: string | number;
        name: string;
        email: string;
        role: "customer" | "admin";
      }
    );

    const message =
      status === "returned"
        ? "Booking marked as returned. Vehicle is now available"
        : "Booking cancelled successfully";

    return res.status(200).json({
      success: true,
      message,
      data: updated,
    });
  } catch (error: any) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

export const bookingController = {
  makeBooking,
  getAllBookings,
};
