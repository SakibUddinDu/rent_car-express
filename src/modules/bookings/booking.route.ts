import {  Router } from "express";
import auth from "../../middleware/auth";
import { bookingController } from "./booking.controller";

const router = Router()

router.post('/', auth('admin', 'customer'), bookingController.makeBooking)
router.get('/', auth('admin', 'customer'), bookingController.getAllBookings)
router.put('/:bookingId', auth('admin', 'customer'), bookingController.getAllBookings)

// router.put('/:bookingId', auth('admin'), bookingController.getAllBookings)
// router.delete('/:bookingId', auth('admin'), bookingController.getAllBookings)

// router.get('/', bookingController.getAllBookings)
// router.get('/:bookingId', bookingController.getSingleBooking)
// router.put('/:bookingId', auth('admin'), bookingController.updateBooking)
// router.delete('/:bookingId', auth('admin'), bookingController.deleteBooking)

export const bookingRoute = router
