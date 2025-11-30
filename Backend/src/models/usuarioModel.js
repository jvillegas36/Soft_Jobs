import pool from "../../db/config.js"
import bcrypt from "bcryptjs";

//get
export const getUserModel = async (email)=>{
    const sqlQuery = "SELECT * FROM usuarios where email= $1;"
    const {rows} =await pool.query(sqlQuery, [email])
    return rows[0];
};

//post crear usuario
export const createUsuarioModel = async({email, password, rol , lenguage}) =>{
    const hashedPassword = bcrypt.hashSync(password)
    const sqlQuery = {
        text : 'insert into usuarios (email, password, rol , lenguage) values ($1, $2, $3, $4) returning email, rol, lenguage',
        values : [email, hashedPassword, rol, lenguage]
    }

    const response = await pool.query(sqlQuery)
    return response.rows[0]
}


//post buscarEmail
export const findUserByEmailModel = async(email) =>{
    const sqlQuery = {
        text: 'select * from usuarios where email =$1',
        values: [email]
    }

    const response = await pool.query(sqlQuery)
    return response.rows[0]
}