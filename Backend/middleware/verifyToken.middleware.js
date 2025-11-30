import  jwt from 'jsonwebtoken'
import dotenv from 'dotenv'
dotenv.config()

export const verifyToken = async(req, res, next)=>{
    try {
        const token=req.header('Authorization')
        if(!token){
            return res.status(400).json({message: 'el token debe estar presente'})
        }

        const extractToken =token.split(' ')[1]
        const decoded = jwt.verify(extractToken, process.env.JWT_SECRET)
        req.user = { email: decoded.email }

        next()

    } catch (error) {
        res.status(400).json({message: 'el token es invalido'})        
    }
}

export const verifyCredentials = (req, res, next) => {
    const { email, password } = req.body;

    if (!email || !password) {
        return res.status(400).json({ message: "Email y password son obligatorios" });
    }

    next();
};