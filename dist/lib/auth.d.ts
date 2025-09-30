import type { Role } from '@prisma/client';
export declare const hashPassword: (password: string) => Promise<string>;
export declare const comparePassword: (password: string, hash: string) => Promise<boolean>;
export declare const signJwt: (userId: number, role: Role) => string;
export declare const verifyJwt: (token: string) => {
    userId: number;
    role: Role;
};
//# sourceMappingURL=auth.d.ts.map