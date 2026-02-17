import mongoose from "mongoose";

const connectDB = async()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URL);
        console.log("mongodb connected");
    }
    catch(error){
        console.error("Db connection Failed");
    }
}
export default connectDB;