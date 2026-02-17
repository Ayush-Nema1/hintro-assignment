import { useEffect, useState, useCallback } from "react";
import { useParams } from "react-router-dom";
import {
  DndContext,
  useDroppable,
  useDraggable
} from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";

import Layout from "../components/Layout";
import API from "../api";
import socket from "../socket";
import "./Board.css";


const columns = ["Todo", "In Progress", "Done"];

const Board = () => {
  const { id } = useParams();

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [users, setUsers] = useState([]);
  const [assigned, setAssigned] = useState("");
  const [deadline, setDeadline] = useState("");

  const token = localStorage.getItem("token");
  const userId = token
    ? JSON.parse(atob(token.split(".")[1])).id
    : null;

  const fetchUsers = useCallback(async () => {
    try {
      const { data } = await API.get("/auth/users");
      setUsers(data);
    } catch (err) {
      console.error("Error fetching users:", err);
    }
  }, []);

  const fetchTasks = useCallback(async () => {
    try {
      const { data } = await API.get(`/tasks/board/${id}`);
      setTasks(data);
    } catch (err) {
      console.error("Error fetching tasks:", err);
    }
  }, [id]);

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  useEffect(() => {
    fetchTasks();

    socket.emit("joinBoard", id);

    const handleCreated = (newTask) => {
      setTasks((prev) => [...prev, newTask]);
    };

    const handleUpdated = (updatedTask) => {
      setTasks((prev) =>
        prev.map((t) =>
          t._id === updatedTask._id ? updatedTask : t
        )
      );
    };

    const handleDeleted = (taskId) => {
      setTasks((prev) =>
        prev.filter((t) => t._id !== taskId)
      );
    };

    socket.on("taskCreated", handleCreated);
    socket.on("taskUpdated", handleUpdated);
    socket.on("taskDeleted", handleDeleted);

    return () => {
      socket.off("taskCreated", handleCreated);
      socket.off("taskUpdated", handleUpdated);
      socket.off("taskDeleted", handleDeleted);
    };
  }, [id, fetchTasks]);

  const createTask = async () => {
    if (!title.trim()) return;

    try {
      await API.post("/tasks", {
        title,
        boardId: id,
        assignedTo: assigned,
        deadline
      });

      setTitle("");
      setAssigned("");
      setDeadline("");
    } catch (err) {
      console.error("Error creating task:", err);
    }
  };

  const moveTask = async (taskId, newList) => {
    setTasks((prev) =>
      prev.map((t) =>
        t._id === taskId ? { ...t, list: newList } : t
      )
    );

    try {
      await API.put(`/tasks/${taskId}/move`, {
        list: newList
      });
    } catch (err) {
      console.error("Error moving task:", err);
      fetchTasks(); // rollback from server
    }
  };

  const deleteTask = async (taskId) => {
    try {
      await API.delete(`/tasks/${taskId}`);
    } catch (err) {
      console.error("Error deleting task:", err);
    }
  };

  const handleDragEnd = async (event) => {
    const { active, over } = event;
    if (!over) return;

    const taskId = active.id;
    const newList = over.id;

    const task = tasks.find((t) => t._id === taskId);

    if (task && task.list !== newList) {
      await moveTask(taskId, newList);
    }
  };

  const getTasks = (list) =>
    tasks.filter((t) => t.list === list);

  return (
    <Layout>
      <div className="board-container">

        <div className="task-create">
          <input
            placeholder="Task title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />

          <select
            value={assigned}
            onChange={(e) => setAssigned(e.target.value)}
          >
            <option value="">Assign User</option>
            {users.map((user) => (
              <option key={user._id} value={user._id}>
                {user.name}
              </option>
            ))}
          </select>

          <input
            type="date"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
          />

          <button onClick={createTask}>
            Add
          </button>
        </div>

        <DndContext onDragEnd={handleDragEnd}>
          <div className="board-columns">
            {columns.map((column) => (
              <Column
                key={column}
                id={column}
                title={column}
                tasks={getTasks(column)}
                userId={userId}
                deleteTask={deleteTask}
              />
            ))}
          </div>
        </DndContext>

      </div>
    </Layout>
  );
};

const Column = ({
  id,
  title,
  tasks,
  userId,
  deleteTask
}) => {
  const { setNodeRef } = useDroppable({ id });

  return (
    <div ref={setNodeRef} className="column">
      <h3>{title}</h3>

      {tasks.map((task) => (
        <Task
          key={task._id}
          task={task}
          userId={userId}
          deleteTask={deleteTask}
        />
      ))}
    </div>
  );
};

const Task = ({ task, userId, deleteTask }) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition
  } = useDraggable({
    id: task._id
  });

  const style = {
    transform: CSS.Translate.toString(transform),
    transition
  };

  const canDelete =
    task.createdBy?._id === userId;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="task-card"
    >
      <div
        className="drag-handle"
        {...listeners}
        {...attributes}
      >
        <div className="DIV">
        ⠿ HOLD (DRAG & DROP)
        </div>
      </div>

      <div className="task-title">
        {task.title}
      </div>

      <div className="assigned-text">
        {task.assignedTo?.name || "Unassigned"}
      </div>

      <div className="deadline-text">
        {task.deadline
          ? new Date(task.deadline).toLocaleDateString()
          : "No deadline"}
      </div>

      {canDelete && (
        <button
          className="delete-btn"
          onClick={() => deleteTask(task._id)}
        >
          Delete
        </button>
      )}
    </div>
  );
};

export default Board;
