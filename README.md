# 🔐 Express.js Multi-Role Authentication API

[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Express.js](https://img.shields.io/badge/Express.js-404D59?style=for-the-badge&logo=express)](https://expressjs.com/)
[![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)](https://www.prisma.io/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-316192?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![JWT](https://img.shields.io/badge/JWT-black?style=for-the-badge&logo=JSON%20web%20tokens)](https://jwt.io/)

RESTful API dengan fitur autentikasi multi-role menggunakan Express.js, TypeScript, Prisma ORM, dan PostgreSQL. Dilengkapi dengan JWT-based authentication dan role-based access control (RBAC).

## ✨ Fitur

- 🔒 **JWT Authentication** - Sistem autentikasi berbasis token
- 👥 **Multi-Role Authorization** - 3 level akses (ADMIN, MANAGER, USER)
- 🛡️ **Protected Routes** - Route yang dilindungi berdasarkan role
- 🔐 **Password Hashing** - Enkripsi password dengan bcryptjs
- 📝 **TypeScript** - Type-safe development
- 🗄️ **Prisma ORM** - Modern database toolkit
- ✅ **Input Validation** - Validasi request body
- 🚀 **Hot Reload** - Development dengan ts-node-dev

## 📋 Prerequisites

Pastikan Anda sudah menginstall:

- [Node.js](https://nodejs.org/) (v16 atau lebih tinggi)
- [PostgreSQL](https://www.postgresql.org/) (v12 atau lebih tinggi)
- [npm](https://www.npmjs.com/) atau [yarn](https://yarnpkg.com/)

## 🚀 Instalasi

### 1. Clone Repository

```bash
git clone https://github.com/JakaJunaedi/express-microservice.git
cd express-microservice
```

### 2. Buat package.json

```bash
npm init -y
```

Update `package.json`:

```json
{
  "name": "express-ts-esm",
  "version": "1.0.0",
  "type": "commonjs",
  "scripts": {
    "seed": "ts-node src/seeder/seed.ts",
    "dev": "ts-node-dev --respawn --transpile-only src/index.ts",
    "start": "node --loader ts-node/esm src/index.ts",
    "build": "tsc"
  },
  "dependencies": {
    "@prisma/client": "^6.16.3",
    "bcryptjs": "^3.0.2",
    "express": "^4.18.2",
    "jsonwebtoken": "^9.0.2"
  },
  "devDependencies": {
    "@types/bcryptjs": "^2.4.6",
    "@types/express": "^4.17.21",
    "@types/jsonwebtoken": "^9.0.10",
    "@types/node": "^20.5.1",
    "nodemon": "^3.0.2",
    "prisma": "^6.16.3",
    "ts-node": "^10.9.1",
    "ts-node-dev": "^2.0.0",
    "typescript": "^5.2.2"
  }
}
```

### 3. Install Dependencies

```bash
# Production dependencies
npm install express prisma @prisma/client bcryptjs jsonwebtoken dotenv cors nodemailer

# Development dependencies
npm install -D typescript @types/express @types/node @types/bcryptjs @types/jsonwebtoken @types/cors ts-node-dev @types/nodemailer
```

### 4. Setup TypeScript

Buat file `tsconfig.json`:

```bash
npx tsc --init
```

Update `tsconfig.json`:

```json
{
  "compilerOptions": {
    // Directories
    "rootDir": "./src",       // Semua source TS berada di src
    "outDir": "./dist",       // Hasil build TS ke dist

    // Module & Target
    "module": "CommonJS",     // Sesuai Node + ts-node
    "moduleResolution": "node",
    "target": "ES2020",       // Output ES2020
    "lib": ["ES2020"],

    // Interop
    "esModuleInterop": true,
    "allowSyntheticDefaultImports": true, 

    // Type checking
    "strict": true,
    "forceConsistentCasingInFileNames": true,
    "isolatedModules": true,
    "skipLibCheck": true,

    // Outputs
    "sourceMap": true,
    "declaration": true,
    "declarationMap": true
  },

  // Include seeder di luar src
  "include": [
    "src",
  ],

  "exclude": [
    "node_modules",
    "dist"
  ]
}
```

### 5. Setup Prisma

```bash
# Initialize Prisma
npx prisma init
```

Update `prisma/schema.prisma`:

```prisma
generator client {
  provider = "prisma-client-js"
  // output   = "../src/generated/prisma"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

enum Role {
  ADMIN
  USER
  SUPERADMIN
}

model User {
  id        Int      @id @default(autoincrement())
  name      String
  role      Role     @default(USER)
  email     String   @unique
  password  String
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
}
```

### 6. Setup Environment Variables

Buat file `.env` di root project:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/express_microservice?schema=public"

# JWT
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"

# Seeder
EMAIL_SEEDER="superadmin@example.com"
PASSWOrD_SEEDER="secretadmin"
NAME_SEEDER="Super Admin"

# Server
PORT=3000
NODE_ENV=development

# Nodemailer
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=465
EMAIL_USER="example@gmail.com"
EMAIL_PASS="1234567890" // ini ada di pengaturan 2FA Kata Sandi Aplikasi
```

⚠️ **Penting:** Jangan commit file `.env` ke repository!

Tambahkan ke `.gitignore`:

```
node_modules/
dist/
.env
*.log
```

### 7. Generate Prisma Client & Migrate Database

```bash
# Generate Prisma Client
npx prisma generate

# Run database migration
npx prisma migrate dev --name init

# (Optional) Open Prisma Studio
npx prisma studio
```

## 📁 Struktur Folder

```
express-auth-api/
├── prisma/
│   ├── migrations/         # Database migrations
│   └── schema.prisma       # Prisma schema
├── src/
│   ├── lib/
│   │   └── prisma.ts     # Prisma client instance
|   |   └── auth.ts     
│   ├── controllers/
│   │   └── authController.ts  # Auth logic
│   │   └── userController.ts  # User Logic
│   ├── middleware/
│   │   └── authMiddleware.ts  # JWT & RBAC middleware
│   ├── routes/
│   │   ├── authRoutes.ts       # Auth endpoints
│   │   └── userRoutes.ts       # Protected endpoints
│   ├── seeder/
│   │   ├── seed.d.ts        # Express type extensions
│   └── index.ts            # Application entry point
├── .env                    # Environment variables
├── .gitignore
├── package.json
├── tsconfig.json
└── README.md
```

## 🏃‍♂️ Menjalankan Aplikasi

### Development Mode

```bash
npm run dev
```

Server akan berjalan di `http://localhost:3000`

### Production Mode

```bash
# Build TypeScript ke JavaScript
npm run build

# Run production server
npm start
```

## 📡 API Endpoints

### Authentication

| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/api/auth/register` | Register user baru | ❌ |
| POST | `/api/auth/login` | Login user | ❌ |
| GET | `/api/auth/profile` | Get user profile | ✅ |

### Protected Routes

| Method | Endpoint | Description | Roles |
|--------|----------|-------------|-------|
| GET | `/api/dashboard` | Dashboard umum | All authenticated |
| GET | `/api/user/content` | Konten user | USER |
| GET | `/api/manager/reports` | Laporan manager | MANAGER |
| GET | `/api/admin/users` | Daftar users | ADMIN |
| GET | `/api/management/stats` | Statistik | ADMIN, MANAGER |

## 🧪 Testing dengan REST Client

Install extension [REST Client](https://marketplace.visualstudio.com/items?itemName=humao.rest-client) di VS Code.

Buat file `api.http`:

```http
### Variables
@baseUrl = http://localhost:3000/api
@token = your-jwt-token-here

### Health Check
GET http://localhost:3000

###
### ============================================
### AUTHENTICATION
### ============================================

### Register User
POST {{baseUrl}}/auth/register
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123",
  "name": "John Doe",
  "role": "USER"
}

### Register Manager
POST {{baseUrl}}/auth/register
Content-Type: application/json

{
  "email": "manager@example.com",
  "password": "password123",
  "name": "Jane Manager",
  "role": "MANAGER"
}

### Register Admin
POST {{baseUrl}}/auth/register
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "password123",
  "name": "Admin User",
  "role": "ADMIN"
}

### Login User
# @name loginUser
POST {{baseUrl}}/auth/login
Content-Type: application/json

{
  "email": "user@example.com",
  "password": "password123"
}

### Login Manager
# @name loginManager
POST {{baseUrl}}/auth/login
Content-Type: application/json

{
  "email": "manager@example.com",
  "password": "password123"
}

### Login Admin
# @name loginAdmin
POST {{baseUrl}}/auth/login
Content-Type: application/json

{
  "email": "admin@example.com",
  "password": "password123"
}

### Get Profile
GET {{baseUrl}}/auth/profile
Authorization: Bearer {{token}}

###
### ============================================
### PROTECTED ROUTES
### ============================================

### Dashboard (All Users)
GET {{baseUrl}}/dashboard
Authorization: Bearer {{token}}

### User Content (USER only)
GET {{baseUrl}}/user/content
Authorization: Bearer {{token}}

### Manager Reports (MANAGER only)
GET {{baseUrl}}/manager/reports
Authorization: Bearer {{token}}

### Admin Users List (ADMIN only)
GET {{baseUrl}}/admin/users
Authorization: Bearer {{token}}

### Management Stats (ADMIN & MANAGER)
GET {{baseUrl}}/management/stats
Authorization: Bearer {{token}}

###
### ============================================
### ERROR TESTING
### ============================================

### Access without token
GET {{baseUrl}}/dashboard

### Access with invalid token
GET {{baseUrl}}/dashboard
Authorization: Bearer invalid-token-here

### Access admin route with user token
GET {{baseUrl}}/admin/users
Authorization: Bearer {{token}}
```

### Cara Menggunakan REST Client:

1. Install extension **REST Client** di VS Code
2. Buat file `api.http` di root project
3. Copy kode di atas ke file tersebut
4. Klik **Send Request** di atas setiap request
5. Setelah login, copy token dari response dan paste ke variable `@token`

## 🔑 Response Examples

### Successful Login

```json
{
  "message": "Login berhasil",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "user": {
    "id": "uuid-here",
    "email": "user@example.com",
    "name": "John Doe",
    "role": "USER",
    "createdAt": "2025-01-01T00:00:00.000Z"
  }
}
```

### Unauthorized Access

```json
{
  "message": "Token tidak ditemukan"
}
```

### Forbidden Access

```json
{
  "message": "Akses ditolak. Role Anda tidak memiliki izin."
}
```

## 🛠️ Development

### Prisma Commands

```bash
# Generate Prisma Client after schema changes
npm run prisma:generate

# Create and apply migrations
npm run prisma:migrate

# Open Prisma Studio (Database GUI)
npm run prisma:studio

# Reset database (⚠️ deletes all data)
npx prisma migrate reset
```

### Create Seed Data (Optional)

Buat file `prisma/seed.ts`:

```typescript
import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcryptjs';

const prisma = new PrismaClient();

async function main() {
  const hashedPassword = await bcrypt.hash('password123', 10);

  // Create Admin
  await prisma.user.upsert({
    where: { email: 'admin@example.com' },
    update: {},
    create: {
      email: 'admin@example.com',
      password: hashedPassword,
      name: 'Admin User',
      role: 'ADMIN',
    },
  });

  // Create Manager
  await prisma.user.upsert({
    where: { email: 'manager@example.com' },
    update: {},
    create: {
      email: 'manager@example.com',
      password: hashedPassword,
      name: 'Manager User',
      role: 'MANAGER',
    },
  });

  // Create User
  await prisma.user.upsert({
    where: { email: 'user@example.com' },
    update: {},
    create: {
      email: 'user@example.com',
      password: hashedPassword,
      name: 'Regular User',
      role: 'USER',
    },
  });

  console.log('✅ Seed data created successfully');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
```

Jalankan seeder:

```bash
npm run prisma:seed
```

## 🧪 Testing dengan cURL

```bash
# Register
curl -X POST http://localhost:3000/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123","name":"Test User","role":"USER"}'

# Login
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"test@example.com","password":"password123"}'

# Access Protected Route
curl -X GET http://localhost:3000/api/dashboard \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | - |
| `JWT_SECRET` | Secret key untuk JWT | - |
| `PORT` | Server port | 3000 |
| `NODE_ENV` | Environment mode | development |

## 🔒 Security Best Practices

- ✅ Password di-hash menggunakan bcryptjs
- ✅ JWT token dengan expiration time
- ✅ Input validation pada request body
- ✅ Role-based access control (RBAC)
- ✅ Environment variables untuk sensitive data
- ✅ CORS configuration
- ⚠️ **Jangan** commit `.env` file
- ⚠️ Ganti `JWT_SECRET` di production

## 📚 Tech Stack

- **Runtime:** Node.js
- **Language:** TypeScript
- **Framework:** Express.js
- **ORM:** Prisma
- **Database:** PostgreSQL
- **Authentication:** JWT (jsonwebtoken)
- **Password Hashing:** bcryptjs
- **Dev Tools:** ts-node-dev

## 🤝 Contributing

Contributions, issues, dan feature requests sangat diterima!

1. Fork repository ini
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## 📄 License

This project is [MIT](LICENSE) licensed.

## 👨‍💻 Author

**Your Name**

- GitHub: [@JakaJunaedi](https://github.com/JakaJunaedi)

## 🙏 Acknowledgments

- [Express.js Documentation](https://expressjs.com/)
- [Prisma Documentation](https://www.prisma.io/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [JWT.io](https://jwt.io/)

---

⭐ Jika project ini membantu, berikan star di GitHub!

Made with ❤️ using TypeScript