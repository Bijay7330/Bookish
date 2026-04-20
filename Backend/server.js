import express from 'express'
import dotenv from 'dotenv/config'
import { dbConnect } from './src/config/dbConnect.js';
import bookRoute from './src/routes/bookRoutes.js';
import cors from 'cors'
import userRoutes from './src/routes/userRoutes.js'
import contactRoute from './src/routes/contactRoute.js'


const app = express();
const port = process.env.PORT || 8007;

dbConnect();

app.use(cors())
app.use(express.json());
app.use('/getBooks',bookRoute);
app.use('/user',userRoutes)
app.use('/send', contactRoute)

app.listen(port,()=>{
    console.log(`Server is connect at port no ${port}`)
})