import mongoose from "mongoose";
import Task from "../models/Task.js";
import Comment from "../models/Comment.js";
import Project from "../models/Project.js";
const accessibleProjects = (userId) => Project.find({ $or: [{ owner: userId }, { members: userId }] }).select("_id");
const canAccessProject = (project, user) => project && (user.role === "admin" || project.owner.equals(user._id) || project.members.some((id) => id.equals(user._id)));
const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
export async function listTasks(req, res) {
  // BUG FIX SV-006: Task list is restricted to projects visible to the signed-in user.
  const projects = await accessibleProjects(req.user._id);
  const accessibleProjectIds = projects.map((project) => project._id);
  const filter = { project: { $in: accessibleProjectIds } };
  if (req.query.project) {
    if (!mongoose.isValidObjectId(req.query.project)) return res.status(400).json({ message: "Invalid project id" });
    // Keep the requested project constrained by the accessible-project allowlist.
    if (!accessibleProjectIds.some((id) => id.equals(req.query.project))) return res.status(403).json({ message: "Project access denied" });
    filter.project = req.query.project;
  }
  if (req.query.status) filter.status = req.query.status;
  if (req.query.search) {
    // BUG FIX SV-011: Search literal text only and limit its length.
    filter.title = { $regex: escapeRegex(String(req.query.search).slice(0, 80)), $options: "i" };
  }
  const tasks = await Task.find(filter).populate("assignee", "name email").populate("createdBy", "name email").populate("project", "name").sort({ createdAt: -1 });
  res.json(tasks);
}
export async function createTask(req, res) {
  const { description, priority, dueDate } = req.body;
  const title = typeof req.body.title === "string" ? req.body.title.trim() : "";
  if (!title || !req.body.project) return res.status(400).json({ message: "Title and project are required" });
  if (!mongoose.isValidObjectId(req.body.project)) return res.status(400).json({ message: "Invalid project id" });
  const project = await Project.findById(req.body.project);
  // BUG FIX SV-008: Verify project access and assignee membership before creating a task.
  if (!canAccessProject(project, req.user)) return res.status(403).json({ message: "Project access denied" });
  let assignee;
  if (req.body.assignee) {
    if (!mongoose.isValidObjectId(req.body.assignee)) return res.status(400).json({ message: "Invalid assignee id" });
    const member = project.members.some((id) => id.equals(req.body.assignee)) || project.owner.equals(req.body.assignee);
    if (!member) return res.status(400).json({ message: "Assignee must belong to the project" });
    assignee = req.body.assignee;
  }
  const task = await Task.create({ title, description, project: project._id, assignee, priority, dueDate, createdBy: req.user._id });
  res.status(201).json(task);
}
async function findAuthorizedTask(id, user) {
  if (!mongoose.isValidObjectId(id)) return { invalid: true };
  const task = await Task.findById(id);
  if (!task) return { task: null };
  const project = await Project.findById(task.project);
  return canAccessProject(project, user) ? { task, project } : { forbidden: true };
}
export async function updateTask(req, res) {
  const found = await findAuthorizedTask(req.params.id, req.user);
  if (found.invalid) return res.status(400).json({ message: "Invalid task id" });
  if (found.forbidden) return res.status(403).json({ message: "Project access denied" });
  if (!found.task) return res.status(404).json({ message: "Task not found" });
  // BUG FIX SV-006/SV-007: Authorize first and update only explicitly mutable fields.
  const updates = {};
  for (const field of ["title", "description", "status", "priority", "dueDate"]) if (req.body[field] !== undefined) updates[field] = req.body[field];
  if (req.body.assignee !== undefined) {
    if (req.body.assignee && !mongoose.isValidObjectId(req.body.assignee)) return res.status(400).json({ message: "Invalid assignee id" });
    const valid = !req.body.assignee || found.project.members.some((id) => id.equals(req.body.assignee)) || found.project.owner.equals(req.body.assignee);
    if (!valid) return res.status(400).json({ message: "Assignee must belong to the project" });
    updates.assignee = req.body.assignee || null;
  }
  const task = await Task.findByIdAndUpdate(found.task._id, updates, { new: true, runValidators: true });
  res.json(task);
}
export async function deleteTask(req, res) {
  const found = await findAuthorizedTask(req.params.id, req.user);
  if (found.invalid) return res.status(400).json({ message: "Invalid task id" });
  if (found.forbidden) return res.status(403).json({ message: "Project access denied" });
  if (!found.task) return res.status(404).json({ message: "Task not found" });
  await Comment.deleteMany({ task: found.task._id });
  await Task.findByIdAndDelete(found.task._id);
  res.json({ message: "Task deleted" });
}
export async function addComment(req, res) {
  const body = typeof req.body.body === "string" ? req.body.body.trim() : "";
  if (!body) return res.status(400).json({ message: "Comment cannot be empty" });
  // BUG FIX SV-009: Check task existence and project access before writing a comment.
  const found = await findAuthorizedTask(req.params.id, req.user);
  if (found.invalid) return res.status(400).json({ message: "Invalid task id" });
  if (found.forbidden) return res.status(403).json({ message: "Project access denied" });
  if (!found.task) return res.status(404).json({ message: "Task not found" });
  const comment = await Comment.create({ task: found.task._id, author: req.user._id, body });
  res.status(201).json(comment);
}
export async function getComments(req, res) {
  // BUG FIX SV-009: Prevent comment disclosure for missing/inaccessible tasks.
  const found = await findAuthorizedTask(req.params.id, req.user);
  if (found.invalid) return res.status(400).json({ message: "Invalid task id" });
  if (found.forbidden) return res.status(403).json({ message: "Project access denied" });
  if (!found.task) return res.status(404).json({ message: "Task not found" });
  const comments = await Comment.find({ task: found.task._id }).populate("author", "name").sort({ createdAt: 1 });
  res.json(comments);
}
