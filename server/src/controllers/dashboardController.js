import Task from "../models/Task.js";
import Project from "../models/Project.js";
export async function getDashboard(req, res) {
  // Align dashboard counts with the project-scoped task list available to this user.
  const projects = await Project.find({ $or: [{ owner: req.user._id }, { members: req.user._id }] }).select("_id");
  const tasks = await Task.find({ project: { $in: projects.map((project) => project._id) } });
  const total = tasks.length;
  const completed = tasks.filter((task) => task.status === "done").length;
  const inProgress = tasks.filter((task) => task.status === "in-progress").length;
  res.json({ total, completed, inProgress, pending: total - completed, completionRate: total ? Math.round((completed / total) * 100) : 0 });
}
