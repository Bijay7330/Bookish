import mongoose from 'mongoose';

const bookSchema =new mongoose.Schema({
    name:String,
    price:Number,
    category:String,
    image:String,
    title:String
},{
    timestamps:true
})

export default mongoose.model("BookStore", bookSchema);