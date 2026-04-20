import contactSchema from "../modals/contactSchema.js";
import { verifyMail } from "../sendMail/sendMail.js";


export const contact = async (req, res) => {
  try {
    const { name, email, number, message } = req.body;

    const user = await contactSchema.create({
      name: name,
      email: email,
      number: number,
      message: message
    });

    verifyMail(name , email , number , message);

    return res.status(201).json({
      success: true,
      message: "Conatct send successfully",
      data: user,
    });
  } catch (error) {
    return res.status(201).json({
      success:false,
      message:error.message
    });
  }
};
