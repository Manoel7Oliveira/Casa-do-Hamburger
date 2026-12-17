import { Router } from "express";
import {
  auth,
  login,
  logout,
  register,
} from "./src/controller/userController.js";

import { authMiddleware } from "./src/middlewares/authMiddleware.js";
import { getProducts } from "./src/controller/productController.js";

export const router = Router();

// Rotas de usuario
router.post("/login", login);
router.post("/register", register);
router.post("/logout", authMiddleware, logout);

router.get("/me", authMiddleware, auth);

// Rotas de Produtos

router.get("/get-products", getProducts);
