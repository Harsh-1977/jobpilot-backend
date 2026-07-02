const User = require("../models/User");

// Register
const register = async (req, res) => {
    try {

        const { fullName, email, password, phone } = req.body;

        const userExists = await User.findOne({ email });

        if (userExists) {
            return res.status(400).json({
                success: false,
                message: "User already exists"
            });
        }

        const user = new User({
            fullName,
            email,
            password,
            phone,
        });

        await user.save();

        res.status(201).json({
            success: true,
            message: "Registration Successful",
            user,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }
};

// Login
const login = async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await User.findOne({ email });

        if (!user) {

            return res.status(404).json({
                success: false,
                message: "User not found",
            });

        }

        if (user.password !== password) {

            return res.status(400).json({
                success: false,
                message: "Invalid Password",
            });

        }

        res.status(200).json({
            success: true,
            message: "Login Successful",
            user,
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message,
        });

    }

};

module.exports = {
    register,
    login,
};