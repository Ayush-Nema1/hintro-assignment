import Task from "../models/Task.js";

export const createTask = async (req, res) => {
  const task = await Task.create({
    title: req.body.title,
    boardId: req.body.boardId,
    assignedTo: req.body.assignedTo,
    deadline: req.body.deadline,
    createdBy: req.user,
    list: "Todo",
  });



  const populatedTask = await task.populate("assignedTo", "name");

  const io = req.app.get("io");
  io.to(task.boardId.toString()).emit("taskCreated", populatedTask);

  res.json(populatedTask);
};

export const getTasksByBoard = async (req, res) => {
  const tasks = await Task.find({
    boardId: req.params.boardId,
  })
    .populate("assignedTo", "name")
    .populate("createdBy", "name");

  res.json(tasks);
};
export const getMyTasks = async (req, res) => {
  const tasks = await Task.find({
    assignedTo: req.user,
  })
    .populate("boardId", "title")
    .populate("assignedTo", "name");

  res.json(tasks);
};

export const moveTask = async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    { list: req.body.list },
    { new: true },
  ).populate("assignedTo", "name");



  const io = req.app.get("io");
  io.to(task.boardId.toString()).emit("taskUpdated", task);

  res.json(task);
};

export const deleteTask = async (req, res) => {
  const task = await Task.findById(req.params.id);

  if (!task) return res.status(404).json({ message: "Not found" });

  if (task.createdBy.toString() !== req.user)
    return res.status(403).json({ message: "Not allowed" });

  await task.deleteOne();



  const io = req.app.get("io");
  io.to(task.boardId.toString()).emit("taskDeleted", task._id);

  res.json({ message: "Deleted" });
};
