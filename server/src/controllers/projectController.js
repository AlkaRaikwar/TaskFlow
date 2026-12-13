import mongoose from "mongoose";
import Project from "../models/Project.js";
import Task from "../models/Task.js";
import Comment from "../models/Comment.js";
const canManage = (project, user) => project && (project.owner.equals(user._id) || user.role === "admin");
export async function listProjects(req, res) {
  const projects = await Project.find({ $or: [{ owner: req.user._id }, { members: req.user._id }] }).populate("owner", "name email").sort({ createdAt: -1 });
  res.json(projects);
}
export async function createProject(req, res) {
  const name = typeof req.body.name === "string" ? req.body.name.trim() : "";
  if (!name) return res.status(400).json({ message: "Project name is required" });
  const project = await Project.create({ name, description: req.body.description || "", owner: req.user._id, members: [req.user._id] });
  res.status(201).json(project);
}
export async function updateProject(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid project id" });
  const existing = await Project.findById(req.params.id);
  if (!existing) return res.status(404).json({ message: "Project not found" });
  // BUG FIX SV-005/SV-007: Owner/admin authorization plus a safe update-field allowlist.
  if (!canManage(existing, req.user)) return res.status(403).json({ message: "Project owner access required" });
  const updates = {};
  if (typeof req.body.name === "string" && req.body.name.trim()) updates.name = req.body.name.trim();
  if (typeof req.body.description === "string") updates.description = req.body.description;
  const project = await Project.findByIdAndUpdate(existing._id, updates, { new: true, runValidators: true }).populate("owner", "name email");
  res.json(project);
}
export async function deleteProject(req, res) {
  if (!mongoose.isValidObjectId(req.params.id)) return res.status(400).json({ message: "Invalid project id" });
  const project = await Project.findById(req.params.id);
  if (!project) return res.status(404).json({ message: "Project not found" });
  // BUG FIX SV-005: Only project owner/admin can delete it.
  if (!canManage(project, req.user)) return res.status(403).json({ message: "Project owner access required" });
  // BUG FIX SV-010: Clean up dependent comments and tasks before deleting the project.
  const tasks = await Task.find({ project: project._id }).select("_id");
  const taskIds = tasks.map((task) => task._id);
  await Comment.deleteMany({ task: { $in: taskIds } });
  await Task.deleteMany({ project: project._id });
  await Project.findByIdAndDelete(project._id);
  res.json({ message: "Project and related tasks/comments deleted" });
}
