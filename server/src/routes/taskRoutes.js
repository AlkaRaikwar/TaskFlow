import { Router } from "express";
import { protect } from "../middleware/auth.js";
import { addComment, createTask, deleteTask, getComments, listTasks, updateTask } from "../controllers/taskController.js";
import { asyncHandler } from "../middleware/asyncHandler.js";
const router = Router(); router.use(protect);
router.get("/", asyncHandler(listTasks)); router.post("/", asyncHandler(createTask));
router.put("/:id", asyncHandler(updateTask)); router.delete("/:id", asyncHandler(deleteTask));
router.get("/:id/comments", asyncHandler(getComments)); router.post("/:id/comments", asyncHandler(addComment));
export default router;
