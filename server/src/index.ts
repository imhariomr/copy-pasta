import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import promptRouter from './router/prompt.route';

dotenv.config();

const app = express();
const port = process.env.PORT;

app.use(express.json());

app.use(cors());
app.use('/extractdata', promptRouter);

app.listen(port,()=>{
    console.log(`App is listening on the ${port}`)
})