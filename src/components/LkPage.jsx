import React from "react";
import { Link } from "react-router-dom";
function LkPage() {
  return (
    <section className="lk-page">
      <h1>Our LinkedIn Network</h1>
      <p>Follow us on LinkedIn to learn about our alumni, events, and achievements.</p>
      <div className="btn-container">
        <Link to="" className="more-btn">Visit LinkedIn Page</Link>
      </div>
    </section>
  );
}
export default LkPage;