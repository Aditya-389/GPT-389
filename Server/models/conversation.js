


import mongoose from 'mongoose';

const messageSchema = new mongoose.Schema({
    role: { 
        type: String, 
        enum: ['user', 'assistant', 'system', 'tool'], 
        required: true 
    },
    content: { 
        type: String, 
        required: true 
    },
    tool_call_id: String,
    name: String,
}, { timestamps: true });

const conversationSchema = new mongoose.Schema({
    threadId: { 
        type: String, 
        required: true, 
        unique: true 
    },
    messages: [messageSchema],
}, { timestamps: true });

export const Conversation = mongoose.model('Conversation', conversationSchema);
