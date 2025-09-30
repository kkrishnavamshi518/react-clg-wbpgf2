import React from "react";
import { Link } from "react-router-dom";
function Results() {
  return (
    <section className="res-page">
      <h1>Results</h1>
      <p>Check the latest examination and weekly mock test results for Intermediate (Class 11 & 12) students.</p>  
      <div className="res-box">        
        <p>Intermediate II Year Final Examination Results - July 2025.</p>
        <p>Intermediate I Year Regular Results - July 2025.</p>
        <p>Intermediate I & II Year Backlog / Revaluation Results - September 2025.</p>
        <p>Weekly Mock Test Results - Class 12 (II Year) - October 2025 (Week 1)</p>
        <p>Weekly Mock Test Results - Class 11 (I Year) - October 2025 (Week 1)</p>
        <p>Weekly Mock Test Results - Class 12 (II Year) - October 2025 (Week 2)</p>
        <p>Weekly Mock Test Results - Class 11 (I Year) - October 2025 (Week 2)</p> 
      </div>
      <div className="btn-container">
        <Link to="" className="more-btn">View More</Link>
      </div>
    </section>
  );
}
export default Results;