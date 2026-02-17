import "./Sidebar.css";
import { useNavigate } from "react-router-dom";

const Sidebar = () => {
  const navigate = useNavigate();

  return (
    <div className="sidebar">
      <button onClick={() => navigate("/dashboard")}>
        Boards
      </button>
      <button onClick={() => navigate("/mytasks")}>
        My Tasks
      </button>
    </div>
  );
};

export default Sidebar;
