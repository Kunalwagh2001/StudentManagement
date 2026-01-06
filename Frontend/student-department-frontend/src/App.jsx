import React, { useEffect, useState } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import Home from "./components/Home";
import ShowDepartments from "./components/ShowDepartments";
import ShowStudents from "./components/ShowStudents";
import AddDepartment from "./components/AddDepartment";
import AddStudent from "./components/AddStudent";
import "./styles/App.css";
import "./styles/Navbar.css";

function App() {
  const location = useLocation();
  const [isDark, setIsDark] = useState(() => localStorage.getItem("dark-mode") === "true");

  useEffect(() => {
    document.body.classList.toggle("dark-mode", isDark);
    localStorage.setItem("dark-mode", isDark);
  }, [isDark]);

  const toggleDarkMode = () => {
    setIsDark(prev => !prev);
  };

  return (
    <div className="app-container">
      <nav className="navbar">
        <div className="logo">🎓 Student Portal</div>
        <div className="nav-links">
          <Link to="/" className={location.pathname === "/" ? "active" : ""}>Home</Link>
          <Link to="/departments" className={location.pathname === "/departments" ? "active" : ""}>All Departments</Link>
          <Link to="/students" className={location.pathname === "/students" ? "active" : ""}>All Students</Link>
          <Link to="/add-department" className={location.pathname === "/add-department" ? "active" : ""}>Add Department</Link>
          <Link to="/add-student" className={location.pathname === "/add-student" ? "active" : ""}>Add Student</Link>
          <button onClick={toggleDarkMode} className="dark-toggle" title="Toggle Dark Mode">
            {isDark ? "🌞" : "🌙"}
          </button>
        </div>
      </nav>

      <main className="page-content fade-in">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/departments" element={<ShowDepartments />} />
          <Route path="/students" element={<ShowStudents />} />
          <Route path="/add-department" element={<AddDepartment />} />
          <Route path="/add-student" element={<AddStudent />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;
