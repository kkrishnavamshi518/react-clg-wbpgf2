import React from "react";
import { Link } from "react-router-dom";
function FbPage() {
  return (
    <section className="fb-page">
      <h1>Our Facebook Community</h1>
      <p>Stay connected with us on Facebook for the latest updates, photos, and news.</p>
      <div className="btn-container">
        <Link to="" className="more-btn">Visit Facebook Page</Link>
      </div>
    </section>
  );
}
export default FbPage;