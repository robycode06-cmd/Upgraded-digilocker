import express from "express";
import dotenv from "dotenv";

//config
dotenv.config();

//const 
const port = process.env.PORT || 5000;
//handler 
export const app = express();

//middlewares
app.use(express.json());
app.use(express.urlencoded({extended:false}));



export default app;

