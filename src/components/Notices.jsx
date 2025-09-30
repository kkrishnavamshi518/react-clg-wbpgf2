import React from "react";
import { Link } from "react-router-dom";
function Notices() {
  return (
    <section className="ntc-page">
      <h1>Circular Notices</h1>
      <p>Stay updated with the latest circulars and important announcements.</p>
      <div className="ntc-box">
        <p>Intermediate II Year Final Examination Schedule - July 2025.</p>
        <p>Intermediate I Year Regular Schedule - July 2025.</p>
        <p>Intermediate I & II Year Backlog / Revaluation Schedule - September 2025.</p>
      </div>
      <div className="btn-container">
        <Link to="" className="more-btn">Read Notices</Link>
      </div>
    </section>
  );
}
export default Notices;