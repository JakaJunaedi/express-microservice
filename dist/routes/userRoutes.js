"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const userController_1 = require("../controllers/userController");
const authMiddleware_1 = require("../middleware/authMiddleware");
const router = express_1.default.Router();
// GET semua user (Admin & SuperAdmin)
router.get('/', authMiddleware_1.authenticate, (0, authMiddleware_1.authorize)(['ADMIN', 'SUPERADMIN']), userController_1.getUsers);
// GET user by ID
router.get('/:id', authMiddleware_1.authenticate, (0, authMiddleware_1.authorize)(['ADMIN', 'SUPERADMIN']), userController_1.getUserById);
// UPDATE user
router.put('/:id', authMiddleware_1.authenticate, (0, authMiddleware_1.authorize)(['ADMIN', 'SUPERADMIN']), userController_1.updateUser);
// DELETE user (SuperAdmin only)
router.delete('/:id', authMiddleware_1.authenticate, (0, authMiddleware_1.authorize)(['SUPERADMIN']), userController_1.deleteUser);
exports.default = router;
//# sourceMappingURL=userRoutes.js.map