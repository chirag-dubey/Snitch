import userModel from "../model/user.model.js";

export const register = async (req, res) => {
    const { email, contact, password, fullname, isSeller } = req.body;

    try {
        // Check if user already exists
        const existUser = await userModel.findOne({
            $or: [
                { email },
                { contact }
            ]
        });

        if (existUser) {
            return res.status(400).json({
                success: false,
                message: "User with this email or contact already exists."
            });
        }

        // Create new user
        const user = await userModel.create({
            email,
            contact,
            password,
            fullname,
            role: isSeller ? "seller" : "buyer"
        });

        // Send response
        return res.status(201).json({
            success: true,
            message: "User registered successfully.",
            user
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
};
export const login = async (req, res) => {
    const { email, password } = req.body;

    try {
        // Check if user exists
        const user = await userModel.findOne({ email });

        if (!user) {
            return res.status(400).json({
                success: false,
                message: "User with this email does not exist."
            });
        }

        // Check if password matches
        const isMatch = await user.comparePassword(password);

        if (!isMatch) {
            return res.status(400).json({
                success: false,
                message: "Incorrect password."
            });
        }

        // Send response
        return res.status(200).json({
            success: true,
            message: "User logged in successfully.",
            user
        });

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}
export const googleAuthCallback = (req, res) => {
    res.redirect("http://localhost:5173/hh");
};