import { findUserByEmailModel } from "../models/usuarioModel.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken"
import dotenv from "dotenv"
dotenv.config()

export const loginUser = async(req,res) =>{
    try {
        const {email, password} = req.body
        const user = await findUserByEmailModel(email)

        if(!user){
            return res
            .status(404)
            .json({mesagge:'Usuario o password incorrecta'})
        }

        const isPasswordValid = bcrypt.compareSync(password, user.password)
        if(!isPasswordValid){
            return res.status(401).json({mesagge: 'No autorizado'})
        }

        const token = jwt.sign(
            { email: user.email },   
            process.env.JWT_SECRET,
            { expiresIn: '60s' }
        );

        return res.status(200).json({token})

    } catch (error) {
        console.error("❌ Error al crear el usuario:", error);
        res.status(500).send("algo salió mal 😢...");
    }
}