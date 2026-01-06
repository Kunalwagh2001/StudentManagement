import React, { useEffect, useState } from "react";
import axios from "axios";
import { motion } from "framer-motion";
import "../styles/AddStudent.css";
import { FiUserPlus } from "react-icons/fi";

export default function AddStudent() {
  const [formData, setFormData] = useState({
    fname: "", lname: "", email: "", conno: "", selectedDep: ""
  });
  const [departments, setDepartments] = useState([]);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    axios.get("http://localhost:9090/api/Departments/getallDepartment")
      .then((res) => setDepartments(res.data))
      .catch(() => triggerToast("Error fetching departments", "error"));
  }, []);

  const triggerToast = (msg, type = "success") => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const { fname, lname, email, conno, selectedDep } = formData;
    if (!fname || !lname || !email || !conno || !selectedDep)
      return triggerToast("Please fill all fields", "error");
    if (isNaN(conno)) return triggerToast("Contact must be numeric", "error");

    try {
      await axios.post("http://localhost:9090/api/Students/addstudent", {
        fname, lname, email, conno, departMod: { id: selectedDep }
      });
      triggerToast("Student added ✅");
      setFormData({ fname: "", lname: "", email: "", conno: "", selectedDep: "" });
    } catch {
      triggerToast("Failed to add student", "error");
    }
  };

  return (
    <motion.div
      className="add-student-container"
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      {toast && <div className={`toast-message ${toast.type}`}>{toast.msg}</div>}

      <motion.form
        className="student-form-card"
        onSubmit={handleSubmit}
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="form-header">🎓 Add Student</h2>
        <input name="fname" placeholder="First Name" value={formData.fname} onChange={handleChange} />
        <input name="lname" placeholder="Last Name" value={formData.lname} onChange={handleChange} />
        <input name="email" placeholder="Email" value={formData.email} onChange={handleChange} />
        <input name="conno" placeholder="Contact No" value={formData.conno} onChange={handleChange} />
        <select name="selectedDep" value={formData.selectedDep} onChange={handleChange}>
          <option value="">Select Department</option>
          {departments.map(dep => (
            <option key={dep.id} value={dep.id}>{dep.depnamet}</option>
          ))}
        </select>
        <motion.button whileHover={{ scale: 1.05 }} type="submit" className="glow-btn">
          <FiUserPlus /> Add Student
        </motion.button>
      </motion.form>
    </motion.div>
  );
}
