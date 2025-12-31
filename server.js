import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import invoiceRoutes from './Routes/invoiceRoutes.js'
import quoteRoutes from './Routes/quoteRoutes.js'


dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGODB_URL).then(()=>{
    console.log("DB is successfully connected")
}).catch((err)=>{
    console.log(err)
})

app.use("/api/invoice", invoiceRoutes)
app.use("/api/quote", quoteRoutes)

const PORT = process.env.PORT || 3000;

app.listen(PORT,()=>{
    console.log(`Server is successfully running in the port ${PORT}`)
})