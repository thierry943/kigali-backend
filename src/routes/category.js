import express from "express";
import { getAllCategories, getCategoryById, createCategory, updateCategory, deleteCategory } from "../controllers/category.js";
import { Protect, AllowedRoles } from "../middleware/auth.js";

const CategoryRoutes = express.Router();

CategoryRoutes.get("/api/categories", getAllCategories);
CategoryRoutes.get("/api/categories/:id", getCategoryById);
CategoryRoutes.post("/api/categories", Protect, AllowedRoles("admin"), createCategory);
CategoryRoutes.put("/api/categories/:id", Protect, AllowedRoles("admin"), updateCategory);
CategoryRoutes.delete("/api/categories/:id", Protect, AllowedRoles("admin"), deleteCategory);

export default CategoryRoutes;
