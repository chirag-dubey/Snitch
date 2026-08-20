import jwt from "jsonwebtoken";
import userModel from "../model/user.model.js";

export const authenticationUser = async (req, res, next) => {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await userModel.findById(decoded.id);

        if (!user) {
            return res.status(403).json({
                message: "Forbidden"
            });
        }

        req.user = user;
        next();

    } catch (err) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }
};


export const authenticationSeller = async (req, res, next) => {
    const token = req.cookies.token;

    if (!token) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }

    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await userModel.findById(decoded.id);

        if (!user || user.role !== "seller") {
            return res.status(403).json({
                message: "you are not a seller"
            });
        }

        req.user = user;
        next();

    } catch (err) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }
};


export const getMe = async (req, res) => {
    const user = req.user;

    res.status(200).json({
        message: "User fetched successfully",
        success: true,
        user: {
            id: user._id,
            email: user.email,
            role: user.role,
            fullName: user.fullName,
            contact: user.contact
        }
    });
};