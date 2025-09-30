"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const bcryptjs_1 = __importDefault(require("bcryptjs"));
const prisma = new client_1.PrismaClient();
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
    const hashedPassword = await bcryptjs_1.default.hash(password, 10);
    const user = await prisma.user.create({
        data: {
            name,
            email,
            password: hashedPassword,
            role: client_1.Role.SUPERADMIN,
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
//# sourceMappingURL=seed.js.map