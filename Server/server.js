
import dotenv from "dotenv";
import express from "express"
import { generate } from "./chatbot.js";
import cors from 'cors';
// import connectToDB from "./config/db.js";

dotenv.config();

const app = express();

const allowedOrigins = process.env.FRONTEND_URL;

app.use(cors({ origin: allowedOrigins }));
app.use(express.json());
// connectToDB();

console.log("Allowed Origins:", process.env.FRONTEND_URL);


app.use('/chat', async(req, res) => {
    const { message, threadId } = req.body;
  
    if (!message || !threadId) {
        res.status(400).json({ message: 'All fields are required!' });
        return;
    }

    console.log('Message', message);

    const result = await generate(message, threadId);
    res.json({ message: result });
    
});

const port = process.env.PORT;
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    
});