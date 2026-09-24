import express from "express";
import cors from "cors";
import LoanRoute from "./routes/LoanRoute.js"

const app = express();

//middleware
app.use(cors());
app.use(express.json()); // agar bisa menerima request dalam format json
app.use(LoanRoute);
app.listen(3000, () => console.log('Server is running on port 3000'));