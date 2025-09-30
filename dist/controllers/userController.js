"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteUser = exports.updateUser = exports.getUserById = exports.getUsers = void 0;
const prisma_1 = __importDefault(require("../lib/prisma"));
// GET semua user (Admin & SuperAdmin)
const getUsers = async (req, res) => {
    try {
        const users = await prisma_1.default.user.findMany({
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                createdAt: true,
            },
        });
        res.json(users);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Gagal mengambil data user. Silakan coba lagi nanti.' });
    }
};
exports.getUsers = getUsers;
// GET user berdasarkan ID (Admin & SuperAdmin)
const getUserById = async (req, res) => {
    const { id } = req.params;
    try {
        const user = await prisma_1.default.user.findUnique({
            where: { id: Number(id) },
            select: {
                id: true,
                name: true,
                email: true,
                role: true,
                createdAt: true,
            },
        });
        if (!user)
            return res.status(404).json({ message: 'User tidak ditemukan.' });
        res.json(user);
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Terjadi kesalahan saat mengambil data user.' });
    }
};
exports.getUserById = getUserById;
// UPDATE user (Admin & SuperAdmin)
const updateUser = async (req, res) => {
    const { id } = req.params;
    const { name, email, role } = req.body;
    try {
        // Cek user dulu
        const existingUser = await prisma_1.default.user.findUnique({ where: { id: Number(id) } });
        if (!existingUser)
            return res.status(404).json({ message: 'User tidak ditemukan.' });
        const updatedUser = await prisma_1.default.user.update({
            where: { id: Number(id) },
            data: { name, email, role },
        });
        res.json({ message: 'User berhasil diperbarui.', user: updatedUser });
    }
    catch (err) {
        console.error(err);
        // Tangani unique constraint error untuk email
        if (err.code === 'P2002' && err.meta?.target?.includes('email')) {
            return res.status(409).json({ message: 'Email sudah digunakan oleh user lain. Gunakan email berbeda.' });
        }
        res.status(500).json({ message: 'Gagal memperbarui user. Silakan coba lagi.' });
    }
};
exports.updateUser = updateUser;
// DELETE user (SuperAdmin only)
const deleteUser = async (req, res) => {
    const { id } = req.params;
    try {
        // Cek dulu apakah user ada
        const existingUser = await prisma_1.default.user.findUnique({ where: { id: Number(id) } });
        if (!existingUser)
            return res.status(404).json({ message: 'User tidak ditemukan.' });
        await prisma_1.default.user.delete({ where: { id: Number(id) } });
        res.json({ message: 'User berhasil dihapus.' });
    }
    catch (err) {
        console.error(err);
        res.status(500).json({ message: 'Gagal menghapus user. Silakan coba lagi nanti.' });
    }
};
exports.deleteUser = deleteUser;
//# sourceMappingURL=userController.js.map