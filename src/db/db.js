const mongoose=require("mongoose")


const connectToDB=async()=>{
    try{
        await mongoose.connect(process.env.DATABASE_URL)
        console.log("MongoDB Connected")
    }catch(err){
        console.error("MongoDB connection failed: ", err)
    }
}

module.exports = connectToDB;