import { User } from "../models/auth.js";
import bcrypt from "bcrypt";

export const Register = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                status: false,
                message: "Field missing"
            });
        }

        const hashPassword = await bcrypt.hash(password, 10);

        const user = await User.create({
            name,
            email,
            password:bcrypt
        });

        res.status(201).json({
            status: true,
            message: "User got created successfully",
            data: user
        });
    } catch (error) {
        console.log(error.message);
        res.status(500).json({
            status: false,
            message: error.message
        });
    }
};

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                status: false,
                message: "Field missing"
            });
        }

        const userExist = await User.find({ email });

        if (!userExist) {
            return res.status(404).json({
                status: false,
                message: "User does not exist, first register"
            });
        }

        const comparePassword = await bcrypt.compare(
            password,
            userExist.password
        );

        if (!comparePassword) {
            return res.status(401).json({
                status: false,
                message: "Invalid password"
            });
        }

        res.status(200).json({
            status: true,
            message: "Login successful",
            data: userExist
        });

    } catch (error) {
        console.log(error.message);
    
    }
};