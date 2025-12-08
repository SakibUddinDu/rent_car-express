import bcrypt from "bcryptjs";
import { Router } from "express";
import { pool } from "../../db/db";
import { userController } from "./user.controller";
import { Roles } from "../auth/auth.constant";
import auth from "../../middleware/auth";

const router = Router()

router.post( '/', userController.createUser)
router.get("/", auth(Roles.admin), userController.getAllUser);
router.put("/:userId", auth(Roles.admin), userController.updateUser);
router.delete("/:userId", auth(Roles.admin), userController.deleteUser);

// router.get("/singleuser", auth(Roles.user,Roles.admin), userController.getSingleUser);

export const userRoute = router