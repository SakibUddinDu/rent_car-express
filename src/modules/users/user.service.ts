import bcrypt from "bcryptjs";
import { pool } from "../../db/db";

interface CreateUserPayload {
  name: string;
  email: string;
  password: string;
  phone: string;
  role: "admin" | "customer";
}

const createUserIntoDB = async (payload: CreateUserPayload) => {
  const { name, email, password, phone, role } = payload;
  const hashedPassword = await bcrypt.hash(password as string, 10);
  const lowerCaseEmail = email.toLowerCase();
  const result = await pool.query(
    `INSERT INTO users(name, email, password, phone, role) VALUES($1,$2,$3,$4,$5) RETURNING *`,
    [name, lowerCaseEmail, hashedPassword, phone, role]
  );
  delete result.rows[0].password;
  return result;
};

const getAllUserIntoDB = async () => {
  const result = await pool.query(
    `
    SELECT id,name,email,role FROM users
    `
  );

  return result;
};

const updateUserInDB = async (
  userId: string,
  payload: Record<string, unknown>
) => {
  const { name, email, phone, role } = payload;
  const result = await pool.query(
    `UPDATE users SET name=$1, email=$2, phone=$3, role=$4 WHERE id=$5 RETURNING id,name,email,role`,
    [name, email, phone, role, userId]
  );
  return result;
}

const deleteUserFromDB = async (userId: string) => {
  const result = await pool.query(
    `DELETE FROM users WHERE id=$1 RETURNING id,name,email,role`,
    [userId]
  );
  return result;
};

export const userServices = {
  createUserIntoDB,
  getAllUserIntoDB,
  updateUserInDB,
  deleteUserFromDB
};
