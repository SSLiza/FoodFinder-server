import prisma from "../../lib/prisma.js";
import { hashPassword, comparePassword } from "../../utils/password.js";
import { generateToken } from "../../utils/jwt.js";
import { AppError } from "../../utils/apiError.js";
import { Role } from "@prisma/client";
const sanitizeUser = (user) => {
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
};
export const registerUser = async (data) => {
    const { name, email, password, role } = data;
    if (!email || !password || !name) {
        throw new AppError("Name, email, and password are required", 400);
    }
    if (password.length < 6) {
        throw new AppError("Password must be at least 6 characters long", 400);
    }
    const existingUser = await prisma.user.findFirst({
        where: { email: email.toLowerCase().trim(), isDeleted: false },
    });
    if (existingUser) {
        throw new AppError("Email is already registered", 400);
    }
    const hashedPassword = await hashPassword(password);
    const targetRole = role && Object.values(Role).includes(role) ? role : Role.USER;
    const newUser = await prisma.user.create({
        data: {
            name: name.trim(),
            email: email.toLowerCase().trim(),
            password: hashedPassword,
            role: targetRole,
        },
    });
    const token = generateToken({
        userId: newUser.id,
        email: newUser.email,
        role: newUser.role,
    });
    return {
        user: sanitizeUser(newUser),
        token,
    };
};
export const loginUser = async (data) => {
    const { email, password } = data;
    if (!email || !password) {
        throw new AppError("Email and password are required", 400);
    }
    const user = await prisma.user.findFirst({
        where: { email: email.toLowerCase().trim(), isDeleted: false },
    });
    if (!user) {
        throw new AppError("Invalid email or password", 401);
    }
    const isPasswordValid = await comparePassword(password, user.password);
    if (!isPasswordValid) {
        throw new AppError("Invalid email or password", 401);
    }
    const token = generateToken({
        userId: user.id,
        email: user.email,
        role: user.role,
    });
    return {
        user: sanitizeUser(user),
        token,
    };
};
export const getCurrentUser = async (userId) => {
    const user = await prisma.user.findFirst({
        where: { id: userId, isDeleted: false },
    });
    if (!user) {
        throw new AppError("User not found", 404);
    }
    return sanitizeUser(user);
};
//# sourceMappingURL=auth.service.js.map