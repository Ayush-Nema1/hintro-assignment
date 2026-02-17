import { Routes, Route } from "react-router-dom";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import MyTasks from "./pages/MyTasks";
import Board from "./pages/Board";

function App() {
  return (
    <Routes>
     
      <Route path="/" element={<Auth />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/mytasks" element={<MyTasks />} />
       <Route path="/board/:id" element={<Board />} />
    </Routes>
  );
}

export default App;
