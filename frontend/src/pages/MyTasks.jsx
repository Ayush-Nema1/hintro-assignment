import { useEffect, useState, useCallback } from "react";
import {
  DndContext,
  useDroppable,
  useDraggable
} from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";

import Layout from "../components/Layout";
import API from "../api";
import socket from "../socket";
import "./MyTask.css";

const columns = ["Todo", "In Progress", "Done"];

const MyTasks = () => {
  const [tasks, setTasks] = useState([]);

  const fetchMyTasks = useCallback(async () => {
    try {
      const { data } = await API.get("/tasks/my");
      setTasks(data);
    } catch (err) {
      console.error("Error fetching my tasks:", err);
    }
  }, []);

  useEffect(() => {
    fetchMyTasks();

    const handleUpdated = (updatedTask) => {
      setTasks((prev) =>
        prev.map((t) =>
          t._id === updatedTask._id
            ? updatedTask
            : t
        )
      );
    };

    socket.on("taskUpdated", handleUpdated);

    return () => {
      socket.off("taskUpdated", handleUpdated);
    };
  }, [fetchMyTasks]);

  const moveTask = async (taskId, newList) => {
    // Optimistic UI update
    setTasks((prev) =>
      prev.map((task) =>
        task._id === taskId
          ? { ...task, list: newList }
          : task
      )
    );

    try {
      await API.put(`/tasks/${taskId}/move`, {
        list: newList
      });
    } catch (err) {
      console.error("Error moving task:", err);
      fetchMyTasks(); // rollback if error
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
      <div className="mytasks-container">
        <h2>My Tasks</h2>

        <DndContext onDragEnd={handleDragEnd}>
          <div className="board-columns">
            {columns.map((column) => (
              <Column
                key={column}
                id={column}
                title={column}
                tasks={getTasks(column)}
              />
            ))}
          </div>
        </DndContext>
      </div>
    </Layout>
  );
};

const Column = ({ id, title, tasks }) => {
  const { setNodeRef } = useDroppable({ id });

  return (
    <div ref={setNodeRef} className="column">
      <h3>{title}</h3>

      {tasks.map((task) => (
        <Task key={task._id} task={task} />
      ))}
    </div>
  );
};

const Task = ({ task }) => {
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

  return (
    <div
      ref={setNodeRef}
      style={style}
      className="task-card"
    >
      <div
        className="drag-handle"
        title="Drag to move task"
        {...listeners}
        {...attributes}
      >
        <div className="DIV">
        DRAG & DROP
        </div>
      </div>

      <div className="task-title">
        {task.title}
      </div>

      <div className="board-name">
        Board: {task.boardId?.title || "Unknown"}
      </div>

      <div className="deadline-text">
        {task.deadline
          ? new Date(task.deadline).toLocaleDateString()
          : "No deadline"}
      </div>
    </div>
  );
};

export default MyTasks;
