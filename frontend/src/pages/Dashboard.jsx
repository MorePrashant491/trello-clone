import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function Dashboard() {
  const [hovered, setHovered] = useState(null);
  const [boards, setBoards] = useState([]);
  const [title, setTitle] = useState("");
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  // GET BOARDS
  const fetchBoards = async () => {
    try {
      const res = await axios.get("http://localhost:5000/api/boards", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setBoards(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchBoards();
  }, []);

  // CREATE BOARD
  const createBoard = async () => {
    if (!title) return;

    try {
      await axios.post(
        "http://localhost:5000/api/boards",
        { title },
        { headers: { Authorization: `Bearer ${token}` } }
      );

      setTitle("");
      fetchBoards();
    } catch (err) {
      console.log(err);
    }
  };

  return (
  <div style={styles.layout}>

    {/* SIDEBAR */}
    <div style={styles.sidebar}>
      <h2 style={{ color: "#fff" }}>Trello Lite</h2>

      <button
        style={styles.logoutBtn}
        onClick={() => {
          localStorage.removeItem("token");
          window.location.href = "/";
        }}
      >
        Logout
      </button>
    </div>

    {/* MAIN CONTENT */}
    <div style={styles.main}>

      <h2 style={styles.title}>Your Boards</h2>

      <div style={styles.createBox}>
        <input
          placeholder="Enter board title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button onClick={createBoard}>Create</button>
      </div>

      <div style={styles.grid}>
        {boards.map((board) => (
          <div
            key={board._id}
            style={{
              ...styles.card,
              transform:
                hovered === board._id ? "scale(1.05)" : "scale(1)",
            }}
            onMouseEnter={() => setHovered(board._id)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => navigate(`/board/${board._id}`)}
          >
            {board.title}
          </div>
        ))}
      </div>

    </div>
  </div>
);
}

const styles = {
  layout: {
    display: "flex",
    height: "100vh",
  },

  sidebar: {
    width: "220px",
    background: "#2d3748",
    color: "#a1cbf8",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "space-between",
  },

  main: {
    flex: 1,
    padding: "30px",
    background: "#a8cdf3",
  },

  title: {
    fontSize: "26px",
    fontWeight: "bold",
    marginBottom: "20px",
  },

  logoutBtn: {
    background: "#e53e3e",
    border: "none",
    padding: "10px",
    color: "#fff",
    borderRadius: "6px",
    cursor: "pointer",
  },

  createBox: {
    display: "flex",
    gap: "10px",
    marginBottom: "25px",
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "20px",
  },

  card: {
    padding: "20px",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "#fff",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "bold",
    boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
    transition: "0.3s",
  },
};

export default Dashboard;