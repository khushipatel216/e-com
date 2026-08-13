import { Router } from "express";
import { login, Register } from "../controller/userController";

export const authRoutes=Router()

authRoutes.post("Register", Register)
authRoutes.post("login",login)