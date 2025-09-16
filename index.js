import express from "express"; 
import "dotenv/config";
import cors from "cors";
import mongoose from "mongoose";
import landingRoutes from "./routes/blog.js";

const app = express();



app.use(express.json());
app.use(cors());
app.use(express.urlencoded({ extended: true }));
app.use("/api/landings", landingRoutes);


app.listen(5000, () => {
  console.log(`Server running on http://localhost:${5000}`);
  connectDB();
});


const connectDB= async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Connected to DB");
    } catch(err){
        console.log(err);
    }
}