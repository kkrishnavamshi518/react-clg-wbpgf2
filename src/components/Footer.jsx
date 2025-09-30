import React from "react";
import { Link } from "react-router-dom";
function Footer() {
  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-logo">
          <img src="images/logo_pjc.jpg" alt="logo_pjc" />
        </div>
        <div className="footer-column">
          <h3>Start a Conversation</h3>
          <p><i className="fas fa-phone"></i> +91-XXXXXXXXXX</p>
          <p><i className="fas fa-phone"></i> +91-XXXXXXXXXX</p>
          <p><i className="fas fa-phone"></i> +91-XXXXXXXXXX</p>
          <p><i className="fas fa-envelope"></i> xxxxxxxxx@gmail.com</p>
        </div>
        <br/>
        <div className="footer-column">
          <h3>Current location</h3>
          <p>Prathiba Junior College</p> 
          <p>Rajendra Nagar</p>
          <p>Mahabubnagar</p> 
          <p>Telangana 500091</p>
        </div>
        <br/>
        <div className="footer-column">
            <h3>College Timings</h3>
          <p>MONDAY TO FRIDAY : 9.00 A.M TO 4.00 P.M</p>
        </div>
      </div>
      <br/>
      <hr/>
      <hr/>
      <br/>
      <div className="footer-bottom">
        <p><i className="fas fa-copyright"></i> 2025 Prathiba Junior College, Mahabubnagar</p>
        <div className="footer-icons">
          <Link to="/fb" ><i className="fa-brands fa-facebook" style={{ color: "royalblue" }}></i></Link>
          <Link to="/lk" ><i className="fa-brands fa-linkedin" style={{ color: "lightblue" }}></i></Link>
        </div>
      </div>
    </footer>
  );
}
export default Footer;