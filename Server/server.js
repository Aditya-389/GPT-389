
import dotenv from "dotenv";
import express from "express"
import { generate } from "./chatbot.js";
import cors from 'cors';
// import connectToDB from "./config/db.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());
// connectToDB();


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