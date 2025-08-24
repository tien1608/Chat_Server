import e from "express";
import jwt from "jsonwebtoken";


export const signToken = (payload, expiresIn) => {
    return jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: expiresIn });  
}
export const verifyToken = (token) => {
    return jwt.verify(token, process.env.JWT_SECRET);
}