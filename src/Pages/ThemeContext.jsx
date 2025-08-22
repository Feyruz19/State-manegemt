import React, { createContext, useState, useEffect, useContext } from "react";
import { useNavigate } from 'react-router-dom';
import { ScanEye } from 'lucide-react';


const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    const storedMode = localStorage.getItem("darkMode");
    if (storedMode !== null) {
      setDarkMode(storedMode === "true");
    }
  }, []);

  const toggleDarkMode = () => {
    setDarkMode(prev => {
      localStorage.setItem("darkMode", !prev);
      return !prev;
    });
  };

  return (
    <ThemeContext.Provider value={{ darkMode, toggleDarkMode }}>
      <div
        style={{
          background: darkMode ? "#000" : "#fff",
          color: darkMode ? "#fff" : "#000",
          minHeight: "100vh",
          transition: "all 0.3s",
        }}
      >
        {children}
      </div>
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);

export const Navbar = () => {
  const { darkMode, toggleDarkMode } = useTheme();
  const navigate = useNavigate();

  return (
    <nav
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px 20px",
        background: darkMode ? "#111" : "#ddd",
        color: darkMode ? "#fff" : "#000",
      }}
    >
      <div>My App</div>
      <button onClick={() => navigate('/')} className="hover: cursor-pointer">Log in</button>
      <button onClick={() => navigate('/register')} className="hover: cursor-pointer">Register</button>
      <button onClick={() => navigate('/homepage')} className="hover: cursor-pointer">Homepage</button>
<div style={{ position: "relative", width: "250px" }}>
  <input
    type="text"
    placeholder="Search..."
    style={{
      width: "100%",
      padding: "5px 35px 5px 10px",
      borderRadius: "5px",
      border: "1px solid #ccc",
      outline: "none",
    }}
  />

  <button
    onClick={() => setPasswordVisible(prev => !prev)}
    style={{
      position: "absolute",
      right: "10px",
      top: "50%",
      transform: "translateY(-50%)",
      background: "transparent",
      border: "none",
      cursor: "pointer",
      padding: 0,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    }}
  >
    <ScanEye />
  </button>
</div>


      <button onClick={toggleDarkMode}>
        {darkMode ? "Light Mode" : "Dark Mode"}
      </button>
    </nav>
  );
};

export default ThemeContext;
