import Task from "../models/taskModel.js";
import multer from "multer";

const upload = multer({ dest: "uploads/" }).array("attachments", 3);

export const createTask = [
  upload,
  async (req, res) => {
    try {
      const task = await Task.create({
        ...req.body,
        assignedTo: req.user._id,
        attachments: req.files?.map(f => f.filename) || [] // Store only filenames
      });
      res.json(task);
    } catch (error) {
      res.status(500).json({ message: "Task creation failed" });
    }
  }
];

// Only show tasks for the logged-in user
export const getTasks = async (req, res) => {
  const tasks = await Task.find({ assignedTo: req.user._id }).populate("assignedTo", "email");
  res.json(tasks);
};
