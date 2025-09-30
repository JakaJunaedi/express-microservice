import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const main = async () => {
  const email = process.env.EMAIL_SEEDER;
  const password = process.env.PASSWORD_SEEDER;
  const name = process.env.NAME_SEEDER;

  if (!email || !password || !name) {
    throw new Error('Missing environment variables: EMAIL_SEEDER, PASSWORD_SEEDER, NAME_SEEDER');
  }

  // Cek apakah SuperAdmin sudah ada
  const existing = await prisma.user.findUnique({ where: { email } });
  if (existing) {
    console.log('SuperAdmin already exists');
    return;
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const user = await prisma.user.create({
    data: {
      name,
      email,
      password: hashedPassword,
      role: Role.SUPERADMIN,
    },
  });

  console.log('SuperAdmin created:', { id: user.id, email: user.email });
};

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
