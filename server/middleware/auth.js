import jwt from "jsonwebtoken"

import prisma from "../prisma/connector.js";

// Keep this fallback aligned with the key used by signup and login in user.js.
const JWT_SECRET = process.env.JWT_SECRET || "dev_jwt_secret_key";

const readToken = (req) => {
    const authorization = req.get("authorization") || "";
    const bearerToken = authorization.match(/^Bearer\s+(.+)$/i)?.[1];
    return bearerToken || req.cookies?.thread_token || null;
};

const auth = async (req, res, next) => {
    try {
        const token = readToken(req);
        if (!token) {
            return res.status(401).json({ msg: "Please login before accessing the resources" })
        }
        const decodedToken = jwt.verify(token, JWT_SECRET)
        if (!decodedToken) {
            return res.status(400).json({ msg: "error while decoding token in auth" })
        }

        // ensure numeric id for Prisma
        const userId = Number(decodedToken.id);
        if (!Number.isInteger(userId) || userId < 1) {
            return res.status(400).json({ msg: "Invalid token payload" });
        }

        const user = await prisma.user.findUnique({
            where: { id: userId },
            include: {
                followers: true,
                threads: true,
                replies: true,
                reposts:true
            },
        });
        if (!user) {
            return res.status(404).json({ msg: "User not found" });
        }

        req.user = { id: userId }
        next()

    }
    catch (error) {
        res.status(400).json({ msg: "error in auth", err: error.message })
    }
}

const optionalAuth = (req, res, next) => {
    const token = readToken(req);
    if (!token) {
        req.user = null;
        return next();
    }

    try {
        const decodedToken = jwt.verify(token, JWT_SECRET);
        const userId = Number(decodedToken.id);
        req.user = Number.isInteger(userId) && userId > 0 ? { id: userId } : null;
    } catch {
        req.user = null;
    }
    return next();
};

export { auth, optionalAuth }
