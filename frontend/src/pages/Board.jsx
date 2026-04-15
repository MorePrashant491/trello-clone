import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams } from "react-router-dom";
import { useDrag, useDrop } from "react-dnd";

function Board() {
  const { id } = useParams();
  const token = localStorage.getItem("token");

  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const statuses = ["todo", "doing", "done"];

  const fetchTasks = async () => {
    const res = await axios.get(`http://localhost:5000/api/tasks/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const createTask = async (status) => {
    if (!title) return;

    await axios.post(
      "http://localhost:5000/api/tasks",
      {
        title,
        boardId: id,
        status,
      },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    setTitle("");
    fetchTasks();
  };

  const moveTask = async (taskId, newStatus) => {
    await axios.put(
      `http://localhost:5000/api/tasks/${taskId}`,
      { status: newStatus },
      {
        headers: { Authorization: `Bearer ${token}` },
      }
    );

    fetchTasks();
  };

  return (
    <div style={styles.container}>
      <h2>Board</h2>

      <div style={styles.columns}>
        {statuses.map((status) => (
          <Column key={status} status={status} moveTask={moveTask}>
            {tasks
              .filter((t) => t.status === status)
              .map((task) => (
                <TaskCard key={task._id} task={task} />
              ))}

            <input
  style={{ marginBottom: "10px" }}
  placeholder="New task..."
  value={title}
  onChange={(e) => setTitle(e.target.value)}
/>

<button
  style={{ width: "100%" }}
  onClick={() => createTask(status)}
>
  Add
</button>
          </Column>
        ))}
      </div>
    </div>
  );
}

// DRAG
const TaskCard = ({ task }) => {
  const [{ isDragging }, drag] = useDrag(() => ({
    type: "TASK",
    item: { id: task._id },
    collect: (monitor) => ({
      isDragging: monitor.isDragging(),
    }),
  }));

  return (
    <div
      ref={drag}
      style={{
        ...styles.card,
        opacity: isDragging ? 0.5 : 1,
        cursor: "grab",
      }}
    >
      {task.title}
    </div>
  );
};

// DROP
const Column = ({ status, children, moveTask }) => {
  const [, drop] = useDrop(() => ({
    accept: "TASK",
    drop: (item) => moveTask(item.id, status),
  }));

  return (
    <div ref={drop} style={styles.column}>
      <h3>{status.toUpperCase()}</h3>
      {children}
    </div>
  );
};

const styles = {
  container: {
    padding: "20px",
    background: "#f4f6f8",
    minHeight: "100vh",
  },

  columns: {
    display: "flex",
    gap: "20px",
    alignItems: "flex-start",
  },

  column: {
    background: "#ebecf0",
    padding: "15px",
    borderRadius: "12px",
    width: "300px",
    minHeight: "450px",
    boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
  },

  card: {
    background: "#fff",
    padding: "12px",
    marginBottom: "12px",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
    fontWeight: "500",
  },
};

export default Board;