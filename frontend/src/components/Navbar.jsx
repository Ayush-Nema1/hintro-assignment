import "./Navbar.css";
import { useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };

  return (
    <div className="navbar">
      <div className="navbar-logo">
        TaskCollab
      </div>

      <div className="navbar-right">
        <span
          className={location.pathname === "/dashboard" ? "active" : ""}
          onClick={() => navigate("/dashboard")}
        >
          Boards
        </span>

        <span
          className={location.pathname === "/mytasks" ? "active" : ""}
          onClick={() => navigate("/mytasks")}
        >
          My Tasks
        </span>
        <span  className={location.pathname === "/activity" ? "active" : ""}
          onClick={() => navigate("/dashboard")}
        ></span>
        <button className="logout-btn" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Navbar;
