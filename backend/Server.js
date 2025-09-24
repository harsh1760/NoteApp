import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import db from "./config/db.js";
import notesRouter from "./router/notes.js";
const app=express();
dotenv.config();
app.use(cors());
app.use(express.json());

app.get("/",(req,res)=>{
    res.send("Hello from server");
});

app.use("/notes",notesRouter);

app.listen(process.env.PORT,()=>{
    console.log(`server is runnig port number ${5000}`);
});