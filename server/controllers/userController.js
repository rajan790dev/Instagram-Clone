import { generateToken } from "../lib/utils.js";
import User from "../model/User.js";
import bcrypt from "bcryptjs";

export const login = async (req, res) => {
  try {
    if (!req.body || !req.body.user) {
      return res.status(400).json({
        success: false,
        message: "User data not provided",
      });
    }
    const { email, password } = req.body.user;
    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Missing Details",
      });
    }
    const user = await User.findOne({ email });
    if (!user) {
      return res.json({ success: false, message: "Account not exist" });
    }
    const isPasswordCorrect = await bcrypt.compare(password, user.password);
    if (!isPasswordCorrect) {
      return res.json({ success: false, message: "Invalid credentials" });
    }
    const token = generateToken(user._id);
    res.json({ success: true, user, token, message: "Login Successfully" });
  } catch (error) {
    return res.json({ success: false, message: error.message });
  }
};
export const signUp = async (req, res) => {
  try {
    if (!req.body || !req.body.user) {
      return res.status(400).json({
        success: false,
        message: "User data not provided",
      });
    }
    const { email, name, password, username } = req.body.user;
    if (!name || !email || !password || !username) {
      return res.status(400).json({
        success: false,
        message: "Missing Details",
      });
    }
    const userExists = await User.findOne({ email });

    if (userExists) {
      return res.status(409).json({
        success: false,
        message: "Account already exists",
      });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
      username,
    });

    const token = generateToken(newUser._id);

    res.status(201).json({
      success: true,
      message: "Account created successfully",
      userData: {
        _id: newUser._id,
        name: newUser.name,
        email: newUser.email,
      },
      token,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export const checkAuth = async(req,res) =>{
    res.json({success:true,user:req.user})
}