import User from "../models/User.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d@$!%*?&]{6,20}$/;
const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Name, email and password are required",
            });
        }

        if (!emailRegex.test(email)) {
            return res.status(400).json({ message: "Invalid email format" });
        }

        if (!passwordRegex.test(password)) {
            return res.status(400).json({
                message: "Password must be 6–20 characters and uapercase and lowercase",
            });
        }

        const existUser = await User.findOne({ email });
        if (existUser) {
            return res.status(400).json({ message: "Email already registered" });
        }

        const salt = await bcrypt.genSalt(11);
        const hash = await bcrypt.hash(password, salt);

        const user = new User({ name, email, password: hash });
        await user.save();

        const token = jwt.sign(
            { id: user._id },
            process.env.Jwt_Secret,
            { expiresIn: "10d" }
        );

        res.status(201).json({
            success: true,
            _id: user._id,
            name: user.name,
            email: user.email,
            token,
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Internal Server Error" });
    }
};

const loginUser = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Email and password are required",
            });
        }

        const foundUser = await User.findOne({ email });
        if (!foundUser) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

        const isMatch = await bcrypt.compare(password, foundUser.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Invalid email or password" });
        }

        const token = jwt.sign(
            { id: foundUser._id },
            process.env.Jwt_Secret,
            { expiresIn: "10d" }
        );

        res.status(200).json({
            success: true,
            _id: foundUser._id,
            name: foundUser.name,
            email: foundUser.email,
            token,
        });
    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Internal Server Error" });
    }
};


const getMe = async (req, res) => {
    res.status(200).json(req.user);
}

export { registerUser, loginUser, getMe };
