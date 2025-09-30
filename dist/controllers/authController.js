"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.login = exports.register = void 0;
const prisma_1 = __importDefault(require("../lib/prisma"));
const auth_1 = require("../lib/auth");
const client_1 = require("@prisma/client");
const register = async (req, res) => {
    const { name, email, password, role } = req.body;
    if (!name || !email || !password || !role) {
        return res.status(400).json({ message: 'Semua field harus diisi.' });
    }
    try {
        const hashedPassword = await (0, auth_1.hashPassword)(password);
        const user = await prisma_1.default.user.create({
            data: {
                name,
                email,
                password: hashedPassword,
                role: client_1.Role[role],
            },
        });
        res.status(201).json({
            message: 'Registrasi berhasil.',
            user: { id: user.id, name: user.name, email: user.email, role: user.role }
        });
    }
    catch (err) {
        // Cek error unique constraint
        if (err.code === 'P2002' && err.meta?.target?.includes('email')) {
            return res.status(409).json({ message: 'Email sudah digunakan. Gunakan email lain.' });
        }
        console.error(err); // log untuk server
        res.status(500).json({ message: 'Terjadi kesalahan saat mendaftar. Silakan coba lagi nanti.' });
    }
};
exports.register = register;
const login = async (req, res) => {
    const { email, password } = req.body;
    const user = await prisma_1.default.user.findUnique({ where: { email } });
    if (!user)
        return res.status(400).json({ message: 'Invalid credentials' });
    const isValid = await (0, auth_1.comparePassword)(password, user.password);
    if (!isValid)
        return res.status(400).json({ message: 'Invalid credentials' });
    const token = (0, auth_1.signJwt)(user.id, user.role);
    res.json({ token });
};
exports.login = login;
//# sourceMappingURL=authController.js.map