const mongoose=require("mongoose");


const userSchema=new mongoose.Schema({
    name:{
        type:String,
        required:true,
        trim:true,
        minLength:3,
    },
    email:{
        type:String,
        required:true,
        trim:true,
        unique:true,
        minLength:3,
    },
    password:{
        type:String,
        required:true,
        trim:true,
        minLength:5,
    }
})
const User=mongoose.model("User",userSchema);
module.exports = User;