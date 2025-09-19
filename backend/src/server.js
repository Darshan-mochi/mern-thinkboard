import express from "express";
import dotenv from "dotenv"
import cors from "cors"

import notesRoutes from "../src/routes/notesRoutes.js"
import { connectionDB } from "./config/db.js";
import rateLimiter from "./middleware/rateLimiter.js";

dotenv.config();


const app = express();
const PORT = process.env.PORT || 5001;




app.use(express.json())

app.use(cors({
    origin: "http://localhost:5173",
}))

app.use(rateLimiter)


app.use("/api/notes",notesRoutes)

connectionDB().then(() => {
    app.listen(PORT,() => {
        console.log("Server started on Port: 5001");
    });
})


//mongodb+srv://mochidarshan8_db_user:nmcc12hX0HpDzIPI@cluster0.t05mrxh.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0