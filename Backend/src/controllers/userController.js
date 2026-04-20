import userSchema from "../modals/userSchema.js";
import dotenv from 'dotenv/config';
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

//User create
export const register = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const user = await userSchema.findOne({ email });
    if (user) {
      return res.status(401).json({
        success: false,
        message: "User has already exist",
      });
    }

    const hashpassword = await bcrypt.hash(password, 10);
    const data = await userSchema.create({
      username: username,
      email: email,
      password: hashpassword,
    });

    return res.status(201).json({
      success: true,
      message: `user has successfully created`,
      data: data,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

//login

export const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const data = await userSchema.findOne({ email });
    if (!data) {
      return res.status(401).json({
        success: false,
        message: "Invalid email",
      });
    }

    const isMatch = await bcrypt.compare(password, data.password);
    if (!isMatch) {
      return res.status(401).json({
        success: false,
        message: "Invalid password",
      });
    }

    if (data && isMatch) {
      const token = jwt.sign({ id: data._id }, process.env.secretkey, {
        expiresIn: "1d",
      });
      return res.status(200).json({
        success: true,
        message: "Login successfull",
        accessToken: token,
        data: data,
      });
    }
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Invalid email",
    });
  }
};
