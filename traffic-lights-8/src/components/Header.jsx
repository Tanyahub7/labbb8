import { NavLink } from "react-router-dom";

const Header = () => {
  // Стилі для посилань
  const linkStyle = ({ isActive }) => ({
    textDecoration: "none",
    color: isActive ? "yellow" : "white", // Активне посилання жовте
    fontWeight: isActive ? "bold" : "normal",
    fontSize: "18px"
  });

  return (
    <header style={{ 
      backgroundColor: "#333", 
      padding: "15px", 
      display: "flex", 
      justifyContent: "center", 
      gap: "30px" 
    }}>
      <NavLink to="/" style={linkStyle}>Головна</NavLink>
      <NavLink to="/vertical" style={linkStyle}>Вертикальний</NavLink>
      <NavLink to="/horizontal" style={linkStyle}>Горизонтальний</NavLink>
    </header>
  );
};

export default Header;