import { PrismaClient, Role } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

const main = async () => {
  const email = 'superadmin@example.com';
  const password = 'supersecret';
  const name = 'Super Admin';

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
