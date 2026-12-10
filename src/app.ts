import express, { Application, Request, Response } from "express";
const app: Application = express();
app.get("/",(req:Request,res:Response)=>{
    console.log("Find Request!")
    res.status(200).json({
        status:true,
        message:"Find Request successfully!"
    })
})


export default app