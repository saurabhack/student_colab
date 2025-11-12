import { app } from "./app.js";
import dotenv from "dotenv"
import connectDB from "./db/index.js";
dotenv.config("./.env")
const port = process.env.PORT || 3000







connectDB().then(()=>{
app.listen(port,()=>{
    console.log(`the server is running on the port of http://localhost:${port}`)
})
}).catch((error)=>{
    console.log("mongodb connection error = ",error)
})

