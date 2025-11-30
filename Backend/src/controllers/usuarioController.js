import { createUsuarioModel, getUserModel } from "../models/usuarioModel.js";

export const getUser = async(req, res) =>{
    try {
        const {email} =req.user
        const post = await getUserModel(email);
        res.json([post])

    } catch (error) {
        console.error("❌ Error al obtener posts:", error);
        res.status(500).send("algo salió mal 😢...");
    }
}

export const registerUser  = async (req, res) =>{
    try {
        const {email, password, rol , lenguage} = req.body
        const user = await createUsuarioModel({email, password, rol , lenguage})
        return res.status(201).json({mesagge:'Usuario Creado', user})
    } catch (error) {
        console.error("❌ Error al crear el usuario:", error);
        res.status(500).send("algo salió mal 😢...");
    }
}