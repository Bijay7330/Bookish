import bookSchema from "../modals/bookSchema.js";

export const getBook = async(req , res)=>{
    try {
        const books = await bookSchema.find();

        return res.status(200).json({
            success:true,
            message:"Successfully get the data",
            data:books
        })
    } catch (error) {
        return res.status(500).json({
            success:false,
            message:error.message
        })
    }
}