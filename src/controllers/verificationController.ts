import { Request, Response } from "express";
import { PrismaClient } from "@prisma/client";
import { sendVerificationEmail } from "../utils/email";

const prisma = new PrismaClient();

const generateCode = () => Math.floor(100000 + Math.random() * 900000).toString();

export const sendCode = async (req: Request, res: Response) => {
  const { email } = req.body;
  if (!email) return res.status(400).json({ message: "Email wajib diisi" });

  const code = generateCode();

  await prisma.verificationCode.upsert({
    where: { email },
    update: { code, expiresAt: new Date(Date.now() + 5 * 60 * 1000) },
    create: { email, code, expiresAt: new Date(Date.now() + 5 * 60 * 1000) },
  });

  await sendVerificationEmail(email, code);

  res.json({ message: "Kode verifikasi sudah dikirim ke email." });
};

export const verifyCode = async (req: Request, res: Response) => {
  const { email, code } = req.body;

  const record = await prisma.verificationCode.findUnique({ where: { email } });
  if (!record) return res.status(400).json({ message: "Kode tidak ditemukan." });

  if (record.code !== code) return res.status(400).json({ message: "Kode salah." });
  if (record.expiresAt < new Date()) return res.status(400).json({ message: "Kode sudah kadaluarsa." });

  res.json({ message: "Verifikasi berhasil, silakan lanjut registrasi." });
};
