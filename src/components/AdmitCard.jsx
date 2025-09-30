import React from "react";
import { Link } from "react-router-dom";
function AdmitCard() {
  return (
    <section className="admcrds-page">
      <h1>Download Admit Card</h1>
      <p>Students can download their admit cards for upcoming examinations here.</p>
      <div className="admcrds-box">
        <p>Intermediate II Year Final Examination Admit Cards - July 2025.</p>
        <p>Intermediate I Year Regular Admit Cards - July 2025.</p>
        <p>Intermediate I & II Year Backlog / Revaluation Admit Cards - September 2025.</p>
      </div>
      <div className="btn-container">
        <Link to="" className="more-btn">Download Now</Link>
      </div>
    </section>
  );
}
export default AdmitCard;