import React from "react";
import { Link } from "react-router-dom";
function Admissions() {
  return (
    <section className="adm-page">
      <h1>Admissions</h1>
      <div className="adm-box">
        <p>Welcome to the Admissions page. Here you will find details about eligibility, process, and guidelines for applying.</p>
      </div>
      <div className="btn-container">
        <Link to="" className="more-btn">Learn More</Link>
      </div>
    </section>
  );
}
export default Admissions;