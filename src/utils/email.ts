import nodemailer from "nodemailer";

export const transporter = nodemailer.createTransport({
  host: process.env.EMAIL_HOST,
  port: Number(process.env.EMAIL_PORT) || 465,
  secure: true, // gunakan true kalau port 465
  auth: {
    user: process.env.EMAIL_USER,
    pass: process.env.EMAIL_PASS,
  },
});

// kirim kode verifikasi
export const sendVerificationEmail = async (to: string, code: string) => {
  await transporter.sendMail({
    from: `"My App" <${process.env.EMAIL_USER}>`,
    to,
    subject: "Kode Verifikasi Registrasi",
    text: `Kode verifikasi Anda adalah: ${code}`,
    html: `<p>Kode verifikasi Anda adalah: <b>${code}</b></p>`,
  });
};
