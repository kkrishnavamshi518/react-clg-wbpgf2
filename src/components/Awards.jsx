import React from "react";
import { Link } from "react-router-dom";
function Awards() {
  return (
    <section className="awd-page">
      <h1>Awards & Achievements</h1>
      <div className="awd-box">
        <p>Discover the various awards and achievements earned by our students and faculty.</p>
      </div>
      <div className="btn-container">
        <Link to="" className="more-btn">View Awards</Link>
      </div>
    </section>
  );
}
export default Awards;