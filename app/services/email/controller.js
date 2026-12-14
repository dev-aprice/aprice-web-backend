"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.sendEmail = void 0;
const resend_1 = require("resend");
// La clave de Resend y el correo de destino se configuran en Railway
// (variables RESEND_API_KEY y CONTACT_EMAIL). Nunca se escriben en el código.
const CONTACT_EMAIL = process.env.CONTACT_EMAIL || 'valentina@aprice.cl';
// Límite simple contra spam: máximo 5 mensajes cada 10 minutos por IP
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map();
const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const sendEmail = async (req, res) => {
    const apiKey = process.env.RESEND_API_KEY;
    if (!apiKey) {
        res.status(503).json({ msg: 'El envío de correos no está configurado' });
        return;
    }
    const ip = String(req.headers['x-forwarded-for'] || req.ip || '').split(',')[0].trim();
    const now = Date.now();
    const recent = (hits.get(ip) || []).filter((t) => now - t < WINDOW_MS);
    if (recent.length >= MAX_PER_WINDOW) {
        res.status(429).json({ msg: 'Demasiados mensajes, intenta más tarde' });
        return;
    }
    hits.set(ip, [...recent, now]);
    try {
        const { from, subject, html, name } = req.body || {};
        if (!from || !html) {
            res.status(400).json({ msg: 'Faltan datos del mensaje' });
            return;
        }
        const resend = new resend_1.Resend(apiKey);
        await resend.emails.send({
            from: process.env.CONTACT_FROM || 'Aprice <onboarding@resend.dev>',
            to: [CONTACT_EMAIL],
            reply_to: String(from),
            subject: `${String(subject || 'Mensaje desde aprice.cl').slice(0, 120)} de ${escapeHtml(String(name || '')).slice(0, 80)}`,
            html: String(html).slice(0, 20000),
        });
        res.status(201).json({ msg: 'Mensaje enviado correctamente' });
    }
    catch (error) {
        res.status(500).json({
            msg: 'Ha ocurrido un error al enviar el correo',
        });
    }
};
exports.sendEmail = sendEmail;
