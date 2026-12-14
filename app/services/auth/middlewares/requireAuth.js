"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.requireAuth = void 0;
const jsonwebtoken_1 = __importDefault(require("jsonwebtoken"));
/**
 * Exige un token válido (el que entrega /auth/login) en la cabecera
 * "Authorization: Bearer <token>". Protege todas las rutas que crean,
 * modifican o borran datos, para que solo el panel con sesión iniciada pueda usarlas.
 */
const requireAuth = (req, res, next) => {
    const header = req.headers.authorization || '';
    const token = header.startsWith('Bearer ') ? header.slice(7) : '';
    if (!token) {
        return res.status(401).json({ success: false, msg: 'Debes iniciar sesión' });
    }
    try {
        jsonwebtoken_1.default.verify(token, process.env.SECRETKEYTOKEN);
        return next();
    }
    catch (error) {
        return res.status(401).json({ success: false, msg: 'Sesión inválida o expirada' });
    }
};
exports.requireAuth = requireAuth;
