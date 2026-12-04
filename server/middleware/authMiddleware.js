import jwt from "jsonwebtoken";

export const protect = (req, res, next) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];

        if (!token) {
            return res.status(401).json({
                message: "Not authorized. Please log in."
            });
        }

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        req.user = decoded;

        next();

    } catch (error) {
        res.status(401).json({
            message: "Invalid or expired token."
        });
    }
};

export const adminOnly = (req, res, next) => {

    if (req.user && req.user.role === "admin") {
        return next();
    }

    res.status(403).json({
        message: "Access denied. Administrators only."
    });
};