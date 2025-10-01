import type { Request, Response } from 'express';
import prisma from '../lib/prisma';
import { hashPassword, comparePassword, signJwt } from '../lib/auth';
import { Role } from '@prisma/client';
import { AuthRequest } from '../middleware/authMiddleware';
import { updateProfileSchema } from '../validators/authValidator';

export const register = async (req: Request, res: Response) => {
  const { name, email, password, role } = req.body;

  if (!name || !email || !password || !role) {
    return res.status(400).json({ message: 'Semua field harus diisi.' });
  }

  try {
    const hashedPassword = await hashPassword(password);

    const user = await prisma.user.create({
      data: {
        name,
        email,
        password: hashedPassword,
        role: Role[role as keyof typeof Role],
      },
    });

    res.status(201).json({
      message: 'Registrasi berhasil.',
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    });

  } catch (err: any) {
    // Cek error unique constraint
    if (err.code === 'P2002' && err.meta?.target?.includes('email')) {
      return res.status(409).json({ message: 'Email sudah digunakan. Gunakan email lain.' });
    }

    console.error(err); // log untuk server
    res.status(500).json({ message: 'Terjadi kesalahan saat mendaftar. Silakan coba lagi nanti.' });
  }
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) return res.status(400).json({ message: 'Invalid credentials' });

  const isValid = await comparePassword(password, user.password);
  if (!isValid) return res.status(400).json({ message: 'Invalid credentials' });

  const token = signJwt(user.id, user.role );
  res.json({ token });
};

// GET profile
export const getProfile = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: 'Unauthorized' });
    }

    const user = await prisma.user.findUnique({
      where: { id: req.user.userId },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
      },
    });

    if (!user) return res.status(404).json({ message: 'User tidak ditemukan.' });

    res.json({ message: 'Profile berhasil diambil', user });
  } catch (err: any) {
    res.status(500).json({ message: 'Gagal mengambil profile', error: err.message });
  }
};

// Update Profile
export const updateProfile = async (req: AuthRequest, res: Response) => {
  try {
    if (!req.user) return res.status(401).json({ message: "Unauthorized" });

    // ✅ Validasi body pakai Zod
    const parsed = updateProfileSchema.safeParse(req.body);
    if (!parsed.success) {
      return res.status(400).json({
        message: "Validasi gagal",
        errors: parsed.error.issues.map((issue) => ({
          field: issue.path[0],
          message: issue.message,
        })),
      });
    }

    const { name, email, password } = parsed.data;

    // Siapkan data untuk update
    const dataToUpdate: any = {};
    if (name) dataToUpdate.name = name;
    if (email) dataToUpdate.email = email;
    if (password) {
      const bcrypt = await import("bcryptjs");
      dataToUpdate.password = await bcrypt.hash(password, 10);
    }

    const updatedUser = await prisma.user.update({
      where: { id: req.user.userId },
      data: dataToUpdate,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        updatedAt: true,
      },
    });

    res.json({ message: "Profile updated successfully", user: updatedUser });
  } catch (error: any) {
    console.error(error);
    res.status(500).json({ message: "Failed to update profile" });
  }
};
