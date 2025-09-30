import type { Request, Response } from 'express';
import prisma from '../lib/prisma';
import { AuthRequest } from '../middleware/authMiddleware';

// GET semua user (Admin & SuperAdmin)
export const getUsers = async (req: AuthRequest, res: Response) => {
  try {
    const users = await prisma.user.findMany({
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });
    res.json(users);
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: 'Gagal mengambil data user. Silakan coba lagi nanti.' });
  }
};


// GET user berdasarkan ID (Admin & SuperAdmin)
export const getUserById = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  try {
    const user = await prisma.user.findUnique({
      where: { id: Number(id) },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });

    if (!user) return res.status(404).json({ message: 'User tidak ditemukan.' });
    res.json(user);
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: 'Terjadi kesalahan saat mengambil data user.' });
  }
};

// UPDATE user (Admin & SuperAdmin)
export const updateUser = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;
  const { name, email, role } = req.body;

  try {
    // Cek user dulu
    const existingUser = await prisma.user.findUnique({ where: { id: Number(id) } });
    if (!existingUser) return res.status(404).json({ message: 'User tidak ditemukan.' });

    const updatedUser = await prisma.user.update({
      where: { id: Number(id) },
      data: { name, email, role },
    });

    res.json({ message: 'User berhasil diperbarui.', user: updatedUser });
  } catch (err: any) {
    console.error(err);

    // Tangani unique constraint error untuk email
    if (err.code === 'P2002' && err.meta?.target?.includes('email')) {
      return res.status(409).json({ message: 'Email sudah digunakan oleh user lain. Gunakan email berbeda.' });
    }

    res.status(500).json({ message: 'Gagal memperbarui user. Silakan coba lagi.' });
  }
};

// DELETE user (SuperAdmin only)
export const deleteUser = async (req: AuthRequest, res: Response) => {
  const { id } = req.params;

  try {
    // Cek dulu apakah user ada
    const existingUser = await prisma.user.findUnique({ where: { id: Number(id) } });
    if (!existingUser) return res.status(404).json({ message: 'User tidak ditemukan.' });

    await prisma.user.delete({ where: { id: Number(id) } });
    res.json({ message: 'User berhasil dihapus.' });
  } catch (err: any) {
    console.error(err);
    res.status(500).json({ message: 'Gagal menghapus user. Silakan coba lagi nanti.' });
  }
};
