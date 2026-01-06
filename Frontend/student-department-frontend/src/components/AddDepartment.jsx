import React, { useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import "../styles/AddDepartment.css";
import { FiPlusCircle } from "react-icons/fi";

export default function AddDepartment() {
  const [depnamet, setDepnamet] = useState("");
  const [intake, setIntake] = useState("");
  const [toast, setToast] = useState(null);

  const triggerToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!depnamet || !intake) return triggerToast("Fill all fields", "error");
    if (isNaN(intake)) return triggerToast("Intake must be numeric", "error");

    try {
      await axios.post("http://localhost:9090/api/Departments/addDepartment", { depnamet, intake });
      triggerToast("Department added ✅");
      setDepnamet(""); setIntake("");
    } catch {
      triggerToast("Failed to add department", "error");
    }
  };

  return (
    <motion.div
      className="add-department-container"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {toast && <div className={`toast-message ${toast.type}`}>{toast.msg}</div>}

      <motion.form
        className="department-form-card"
        onSubmit={handleSubmit}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="form-header">🏢 Add Department</h2>
        <input placeholder="Department Name" value={depnamet} onChange={(e) => setDepnamet(e.target.value)} />
        <input placeholder="Intake" value={intake} onChange={(e) => setIntake(e.target.value)} />
        <motion.button whileHover={{ scale: 1.05 }} type="submit" className="glow-btn">
          <FiPlusCircle /> Add Department
        </motion.button>
      </motion.form>
    </motion.div>
  );
}
