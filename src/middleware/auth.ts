import { NextFunction, Request, Response } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { pool } from "../db/db";

const auth = (...roles: ("customer" | "admin")[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const authHeader = req.headers.authorization;

      if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.status(401).json({
          success: false,
          message: "Authorization token missing or invalid",
        });
      }

      // Extract the token
      const token = authHeader.split(" ")[1];

      const tokenVerified = jwt.verify(
        token as string,
        process.env.SECRET as string
      ) as JwtPayload;

      const verifiedUser = await pool.query(
        `SELECT * FROM users WHERE email=$1`,
        [tokenVerified.email]
      );

      if (verifiedUser.rows.length === 0) {
        return res.status(404).json({
          success: false,
          message: "User not found!",
        });
      }

      req.verifiedUser = tokenVerified;

      // Role based access
      if (roles.length && !roles.includes(tokenVerified.role)) {
        return res.status(403).json({
          success: false,
          message: "You are not authorized - access denied",
        });
      }

      next();
    } catch (error: any) {
      return res.status(401).json({
        success: false,
        message: "Invalid or expired token",
        error: error.message,
      });
    }
  };
};

export default auth;

