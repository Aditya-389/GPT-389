

import mongoose from "mongoose"


const connectToDB = async() => {
    try {
        await mongoose.connect(
            process.env.MONGODB_URL
        );
        console.log("MongoDB connection successfull");
        
    }catch(error) {
        console.log("MongoDB Connection Failed");
        process.exit(1);
        
    }
}

export default connectToDB;