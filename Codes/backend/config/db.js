import mongoose from "mongoose";

const connectDb= async()=>{
    try {
         await mongoose.connect(process.env.MONGO_URI);
          console.log("Connected to Database Successfully");

    } catch (error) {
        console.log(" Error in DB", error)
    }
}

export default connectDb;