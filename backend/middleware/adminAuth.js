import jwt from 'jsonwebtoken';
import fs from 'fs';
import path from 'path';

const logFile = path.resolve('debug.log');
const log = (msg) => {
    const timestamp = new Date().toISOString();
    fs.appendFileSync(logFile, `[${timestamp}] ${msg}\n`);
    console.log(msg);
};

const adminAuth = async (req, res, next) => {
    log("--- ADMIN AUTH CHECK ---");
    try {
        const { token } = req.headers;
        log(`Token received: ${token ? "YES" : "NO"}`);
        if (!token) {
            log("Auth failed: No token");
            return res.json({ success: false, message: "Not Authorized Login Again" });
        }
        const token_decode = jwt.verify(token, process.env.JWT_SECRET);
        log(`Token decoded: ${token_decode}`);
        log(`Expected: ${process.env.ADMIN_EMAIL}${process.env.ADMIN_PASSWORD}`);
        if (token_decode !== process.env.ADMIN_EMAIL + process.env.ADMIN_PASSWORD) {
            log("Auth failed: Token mismatch");
            return res.json({ success: false, message: "Not Authorized Login Again" });
        }
        log("Auth success");
        next();
    } catch (error) {
        log(`Auth Error: ${error.message}`);
        res.json({ success: false, message: error.message });
    }
}

export default adminAuth;
