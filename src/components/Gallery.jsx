import React from "react";
import { Link } from "react-router-dom";
function Gallery() {
  return (
    <section className="gallery">
      <h1>Gallery</h1>
      <p>A Glimpse of Our Campus Activities and Events.</p>
      <div className="gallery-container">
        <img src="images/s1.jpg" alt="gallery1" width="25%" height="20%" />
        <img src="images/s2.jpg" alt="gallery2" width="25%" height="20%" />
        <img src="images/s3.jpg" alt="gallery3" width="25%" height="20%" />
        <img src="images/s4.jpg" alt="gallery4" width="25%" height="20%" />
        <img src="images/s5.jpg" alt="gallery5" width="25%" height="20%" />
        <img src="images/s6.jpg" alt="gallery6" width="25%" height="20%" />
      </div>
      <div className="btn-container">
        <Link to="/alumni" className="more-btn">EXPLORE MORE</Link>
      </div>
    </section>
  );
}
export default Gallery;