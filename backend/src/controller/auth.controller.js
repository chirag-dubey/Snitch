import userModel from "../model/user.model.js";
import jwt from "jsonwebtoken";



async function sendTokenResponse(user, res, message) {

    const token = jwt.sign({
        id: user._id,
    }, process.env.JWT_SECRET, {
        expiresIn: "7d"
    })

    res.cookie("token", token)

    res.status(200).json({
        message,
        success: true,
        user: {
            id: user._id,
            email: user.email,
            contact: user.contact,
            fullname: user.fullname,
            role: user.role
        }
    })

}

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
    return sendTokenResponse(user, res, "User logged in successfully.");

    } catch (error) {
        console.error(error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        });
    }
}
export const googleAuthCallback = async (req, res) => {
    const { id, displayName, emails, photos } = req.user;

    const email = emails[0].value;
    const profilePic = photos[0].value;

    let user = await userModel.findOne({ googleId: id });

if (!user) {
    user = await userModel.findOne({ email });

    if (user) {
        user.googleId = id;
        await user.save();
    } else {
        user = await userModel.create({
            email,
            fullname: displayName,
            googleId: id,
            role: "buyer",
        });
    }
}

    const token = jwt.sign(
        {
            id: user._id
        },
        process.env.JWT_SECRET,
        {
            expiresIn: "7d"
        }
    );

    res.cookie("token", token);

    res.redirect("http://localhost:5173/");
};
export const getMe = async (req, res) => {
    const user = req.user;

    res.status(200).json({
        message: "User fetched successfully",
        success: true,
        user: {
            id: user._id,
            email: user.email,
            contact: user.contact,
            fullname: user.fullname,
            role: user.role
        }
    });
};

export const logout = async (req, res) => {
    res.clearCookie("token");
    res.status(200).json({
        message: "User logged out successfully",
        success: true
    });
};
 
