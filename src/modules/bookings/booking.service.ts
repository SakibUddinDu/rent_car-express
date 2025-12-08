import { pool } from "../../db/db";
import { calculateTotalDays } from "../../utils/calculateTotalRent";
import { validateDate } from "../../utils/validateDate";

const makeBookingToDB = async (payload: Record<string, unknown>) => {
  const { customer_id, vehicle_id, rent_start_date, rent_end_date } = payload;

  validateDate(rent_start_date as string, rent_end_date as string);
  const totalRentDays = calculateTotalDays(
    rent_start_date as string,
    rent_end_date as string
  );

  const vehiclebookingsDB = await pool.query(
    `SELECT * FROM vehicles WHERE id = $1`,
    [vehicle_id]
  );

  if (vehiclebookingsDB.rows.length === 0) {
    throw new Error("Vehicle not found");
  }

  const vehicle = vehiclebookingsDB.rows[0];

  if (vehicle.availability_status !== "available") {
    throw new Error("Vehicle is already booked");
  }

  // Price calculation
  const total_price = totalRentDays * Number(vehicle.daily_rent_price);

  // Insert booking

  const bookingbookingsDB = await pool.query(
    `INSERT INTO bookings 
       (customer_id, vehicle_id, rent_start_date, rent_end_date, total_price, status)
       VALUES ($1, $2, $3, $4, $5, 'active')
       RETURNING *`,
    [customer_id, vehicle_id, rent_start_date, rent_end_date, total_price]
  );

  const booking = bookingbookingsDB.rows[0];

  // Update vehicle status → booked
  await pool.query(
    `UPDATE vehicles SET availability_status='booked' WHERE id=$1`,
    [vehicle_id]
  );

  // Final response matching EXACT format
  return {
    ...booking,
    vehicle: {
      vehicle_name: vehicle.vehicle_name,
      daily_rent_price: vehicle.daily_rent_price,
    },
  };
};
const getAllBookingsFromDb = async (user: {
  id: string | number;
  name: string;
  email: string;
  role: "customer" | "admin";
}) => {
  const bookingsDB = await pool.query(`SELECT * FROM bookings`);
  const customersDB = await pool.query(`SELECT * FROM users WHERE role='customer'`);
  const vehiclesDB = await pool.query(`SELECT * FROM vehicles`);

  if (user.role === "admin") {
    return bookingsDB.rows.map((b) => {
      const customer = customersDB.rows.find((c) => c.id === b.customer_id);
      const vehicle = vehiclesDB.rows.find((v) => v.id === b.vehicle_id);
      return {
        id: b.id,
        customer_id: b.customer_id,
        vehicle_id: b.vehicle_id,
        rent_start_date: b.rent_start_date,
        rent_end_date: b.rent_end_date,
        total_price: Number(b.total_price),
        status: b.status,
        customer: customer ? { name: customer.name, email: customer.email } : null,
        vehicle: vehicle
          ? { vehicle_name: vehicle.vehicle_name, registration_number: vehicle.registration_number }
          : null,
      };
    });
  } else {
    return bookingsDB.rows
      .filter((b) => b.customer_id === Number(user.id))
      .map((b) => {
        const vehicle = vehiclesDB.rows.find((v) => v.id === b.vehicle_id);
        return {
          id: b.id,
          vehicle_id: b.vehicle_id,
          rent_start_date: b.rent_start_date,
          rent_end_date: b.rent_end_date,
          total_price: Number(b.total_price),
          status: b.status,
          vehicle: vehicle
            ? {
                vehicle_name: vehicle.vehicle_name,
                registration_number: vehicle.registration_number,
                type: vehicle.type,
              }
            : null,
        };
      });
  }
};
const updateBookingStatusInDB = async (
  bookingId: number,
  status: string,
  user: {
    id: string | number;
    name: string;
    email: string;
    role: "customer" | "admin";
  }
) => {
  // Implementation for updating booking status in the database
  console.log(status)
    const bookingDB = await pool.query(`SELECT * FROM bookings WHERE id=$1`, [bookingId]);
    if (bookingDB.rows.length === 0) {
      throw new Error("Booking not found");
    }
    const booking = bookingDB.rows[0];
    if (user.role === "customer" && booking.customer_id !== Number(user.id)) {
      throw new Error("You are not authorized to update this booking");
    }   
    const updatedBookingDB = await pool.query(
      `UPDATE bookings SET status=$1 WHERE id=$2 RETURNING *`,
      [status, bookingId]
    );
    const updatedBooking = updatedBookingDB.rows[0];

    // If booking is cancelled or returned, update vehicle status to available
    if (status === "cancelled" || status === "returned") {
      const result = await pool.query(
        `UPDATE vehicles SET availability_status='available' WHERE id=$1`,
        [booking.vehicle_id]
      );
      console.log(result)
    }
    return updatedBooking;
};

export const bookingService = {
  makeBookingToDB,
  getAllBookingsFromDb,
  updateBookingStatusInDB,
};
