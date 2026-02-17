import Layout from "../components/Layout";
import "./Dashboard.css";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import API from "../api";

const Dashboard = () => {
  const navigate = useNavigate();
  const [boards, setBoards] = useState([]);
  const [title, setTitle] = useState("");

  useEffect(() => {
    fetchBoards();
  }, []);

  const fetchBoards = async () => {
    const { data } = await API.get("/boards");
    setBoards(data);
  };

  const createBoard = async () => {
    if (!title) return;

    await API.post("/boards", { title });
    setTitle("");
    fetchBoards();
  };

  return (
    <Layout>
      <div className="dashboard-container">

        <div className="dashboard-header">
          <h2>Your Boards</h2>

          <div className="board-create">
            <input
              placeholder="Board name..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <button onClick={createBoard}>
              + Create
            </button>
          </div>
        </div>

        <div className="boards-grid">
          {boards.map((board) => (
            <div
              key={board._id}
              className="board-card"
              onClick={() => navigate(`/board/${board._id}`)}
            >
              {board.title}
            </div>
          ))}
        </div>

      </div>
    </Layout>
  );
};

export default Dashboard;
