import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors';
const app = express()
dotenv.config();

import chatbotRoute from './routes/chatbot.route.js'
const port = process.env.PORT ;
//database connection

app.use(express.json());
mongoose.connect(process.env.MONGO_URI)
.then(() => {
    console.log('✅ Database Connected Successfully');
    
})
.catch(err => {
    console.error('❌ Database Connection Failed:', err);

});
app.use(cors());
//route middleware
app.use("/bot/v1/",chatbotRoute);


app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})
