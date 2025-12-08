import bcrypt from "bcryptjs"
import { pool } from "../../db/db"
import jwt from "jsonwebtoken";
import { userController } from "../users/user.controller";

const signInUserIntoDB = async (email: string, password: string) => {
    const user = await pool.query(
        `SELECT * FROM users WHERE email=$1`,
        [email]
    )
    if (user.rows.length === 0) {
        throw new Error("User not found!");
    }

    const matchedPass = await bcrypt.compare(password, user.rows[0].password)
    if (!matchedPass) {
        throw new Error("Invalid Credentials");
    }
    const jwtPayload = {
        id: user.rows[0].id,
        name: user.rows[0].name,
        email: user.rows[0].email,
        role: user.rows[0].role,
    }

    const token = jwt.sign(jwtPayload,`${process.env.SECRET}` , { expiresIn: "3d" })
    delete user.rows[0].password

    return {
        token,
        user: user.rows[0]
    }

}
export const authServices = {
    signInUserIntoDB
}