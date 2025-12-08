import { pool } from "../../db/db";

const createVehicleToDB = async (payload: Record<string, unknown>) => {
  const {
    vehicle_name,
    type,
    registration_number,
    daily_rent_price,
    availability_status,
  } = payload;

  // Check if already exists
  const check = await pool.query(
    `SELECT * FROM vehicles WHERE registration_number = $1`,
    [registration_number]
  );

  if (check.rows.length > 0) {
    throw new Error("Vehicle with this registration number already exists");
  }
  console.log("vn", vehicle_name);
  const result = await pool.query(
    `INSERT INTO vehicles( vehicle_name, type, registration_number, daily_rent_price, availability_status) VALUES($1, $2,$3,$4,$5) RETURNING *`,
    [
      vehicle_name,
      type,
      registration_number,
      daily_rent_price,
      availability_status,
    ]
  );

  return result.rows[0];
};

const getAllVehiclesFromDb = async () => {
  const result = await pool.query(`SELECT * FROM vehicles`);
  return result;
};

const getSingleVehicleFromDb = async (vehicleId: string) => {
  const result = await pool.query(`SELECT * FROM vehicles WHERE id = $1`, [
    vehicleId,
  ]);
  return result.rows[0];
};
const updateVehicleInDb = async (
  vehicleId: string,
  payload: Record<string, unknown>
) => {
  const {
    vehicle_name,
    type,
    registration_number,
    daily_rent_price,
    availability_status,
  } = payload;
  const result = await pool.query(
    `UPDATE vehicles SET vehicle_name=$1, type=$2, registration_number=$3, daily_rent_price=$4, availability_status=$5 WHERE id=$6 RETURNING *`,
    [
      vehicle_name,
      type,
      registration_number,
      daily_rent_price,
      availability_status,
      vehicleId,
    ]
  );
  return result.rows[0];
};

const deleteVehicleFromDb = async (vehicleId: string) => {
  const result = await pool.query(
    `DELETE FROM vehicles WHERE id = $1 RETURNING *`,
    [vehicleId]
  );
  return result.rows[0];
};

export const vehicleService = {
  createVehicleToDB,
  getAllVehiclesFromDb,
  getSingleVehicleFromDb,
  updateVehicleInDb,
  deleteVehicleFromDb,
};
