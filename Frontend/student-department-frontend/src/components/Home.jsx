import React from "react";
import { motion } from "framer-motion";
import { FiBook, FiUsers, FiHome, FiAward } from "react-icons/fi";
import "../styles/Home.css";

function Home() {
  const features = [
    { icon: <FiBook size={24} />, title: "Department Management", desc: "Easily add and manage academic departments" },
    { icon: <FiUsers size={24} />, title: "Student Records", desc: "Comprehensive student information system" },
    { icon: <FiAward size={24} />, title: "Academic Tracking", desc: "Monitor student progress and performance" }
  ];

  return (
    <motion.div 
      className="home-container"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <div className="hero-section">
        <motion.div 
          className="hero-content"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="welcome-text">Welcome to <span>EduManage Pro</span></h1>
          <p className="intro-text">
            The comprehensive solution for modern educational institution management. 
            Streamline operations and enhance student experience.
          </p>
          <motion.img
            className="home-image"
            src="https://cdn-icons-png.flaticon.com/512/3135/3135768.png"
            alt="Student Portal"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.4 }}
          />
        </motion.div>
      </div>

      <div className="features-section">
        <h2>Key Features</h2>
        <div className="features-grid">
          {features.map((feature, index) => (
            <motion.div 
              key={index}
              className="feature-card"
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 + index * 0.1 }}
              whileHover={{ y: -5 }}
            >
              <div className="feature-icon">{feature.icon}</div>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>

      <footer className="home-footer">
        <p>© 2023 EduManage Pro. All rights reserved.</p>
        
        <div className="footer-contact">
          <p><strong>Developer:</strong> Divyesh Wagh</p>
          <p><strong>Email:</strong> <a href="mailto:waghdivyesh4@gmail.com">waghdivyesh4@gmail.com</a></p>
          <p><strong>Contact:</strong> <a href="tel:+919325999737">+91 9325999737</a></p>
        </div>

        <div className="footer-links">
          <a href="https://www.linkedin.com/in/divyesh-wagh-5b327b294" target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <span>•</span>
          <a href="https://github.com/DivyeshWagh" target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
        </div>
      </footer>
    </motion.div>
  );
}

export default Home;
