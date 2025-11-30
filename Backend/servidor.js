import express, { json } from 'express'
import 'dotenv/config'
import cors from "cors";

import { logCons } from './middleware/log.middleware.js'

import userRouter from "./routers/usuario.router.js"
import authRouter from "./routers/auth.router.js"

const PORT= process.env.PORT || 3000;
const app = express();

app.use(express.json());
app.use(cors());
app.use(logCons)


app.use(authRouter)
app.use(userRouter)


app.listen(3000, ()=> console.log("🔥 Server corriendo en http://localhost:3000"))