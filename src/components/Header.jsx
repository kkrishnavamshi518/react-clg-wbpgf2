import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";
function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const handleLinkClick = () => setMenuOpen(false);
  return (
    <header>
      <div className="hdr-content">
        <div className="logo">          
          <img src="images/logo_pjc.jpg" alt="header-logo"/>
        </div>        
        <div className={`hdr-bar${menuOpen ? " active" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
          tabIndex={0}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          onKeyDown={(e) => e.key === "Enter" && setMenuOpen(!menuOpen)}
        >
          <i className="fa fa-bars"></i>
        </div>
        <div id="two" className={menuOpen ? "open" : ""}>
          <Link to="/home" onClick={handleLinkClick}>Home</Link>
          <Link to="/about" onClick={handleLinkClick}>About</Link>
          <Link to="/dashboard" onClick={handleLinkClick}>Dashboard</Link>
          <Link to="/academics" onClick={handleLinkClick}>Academics</Link>
          <Link to="/alumni" onClick={handleLinkClick}>Alumni</Link>
          <Link to="/contact-inf" onClick={handleLinkClick}><i className="fas fa-phone"></i> Contact</Link>
          <Link to="/fb" onClick={handleLinkClick}><i className="fa-brands fa-facebook" style={{ color: "royalblue" }}></i></Link>
          <Link to="/lk" onClick={handleLinkClick}><i className="fa-brands fa-linkedin" style={{ color: "lightblue" }}></i></Link>
          <Link to="/gd" onClick={handleLinkClick}><i className="fa-solid fa-user-graduate" style={{ color: "royalblue" }}></i></Link>
        </div>
      </div>
    </header>
  );
}
export default Header;