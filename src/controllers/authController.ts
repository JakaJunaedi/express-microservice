import type { Request, Response } from 'express';
import prisma from '../lib/prisma';
import { hashPassword, comparePassword, signJwt } from '../lib/auth';
import { Role } from '@prisma/client';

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

  const token = signJwt(user.id, user.role);
  res.json({ token });
};
