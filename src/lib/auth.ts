import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import type { Role } from '@prisma/client';

const JWT_SECRET = process.env.JWT_SECRET || 'Qwerty123';

export const hashPassword = async (password: string) => {
  const salt = await bcrypt.genSalt(10);
  return await bcrypt.hash(password, salt);
};

export const comparePassword = async (password: string, hash: string) => {
  return await bcrypt.compare(password, hash);
};

export const signJwt = (userId: number, role: Role | null) => {
  return jwt.sign({ userId, role }, JWT_SECRET, { expiresIn: '1h' });
};

export const verifyJwt = (token: string) => {
  return jwt.verify(token, JWT_SECRET) as { userId: number; role: Role };
};
