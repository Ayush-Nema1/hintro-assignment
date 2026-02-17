import Navbar from "./Navbar";
import Sidebar from "./Sidebar";

const Layout = ({ children }) => {
  return (
    <div className="layout">
      <Navbar />
      <div className="layout-main">
       
        <div className="layout-content">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;
