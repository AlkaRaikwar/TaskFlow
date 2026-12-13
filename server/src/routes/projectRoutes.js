import { Router } from "express";
import { protect } from "../middleware/auth.js";
import { createProject, deleteProject, listProjects, updateProject } from "../controllers/projectController.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
const router = Router(); router.use(protect);
router.get("/", asyncHandler(listProjects)); router.post("/", asyncHandler(createProject));
router.put("/:id", asyncHandler(updateProject)); router.delete("/:id", asyncHandler(deleteProject));
export default router;
