import express from "express";
import cors from "cors";
import KaryawanRoute from "./routes/KaryawanRoute.js"

const app = express();

//middleware
app.use(cors());
app.use(express.json()); // agar bisa menerima request dalam format json
app.use(KaryawanRoute);
app.listen(5000, () => console.log('Server up and Running'));