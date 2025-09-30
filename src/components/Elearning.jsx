import React from "react";
import { Link } from "react-router-dom";
function Elearning() {
  return (
      <section className="elearning">
        <h1>Interdisciplinary Learning Campus</h1>
        <p>Building Bridges between Knowledge and Real-world Solutions.</p>
        <div className="ecards-container">
          {[
            {
              iconClass: "fa-solid fa-people-group",
              title: "Collaborative Learners",
              desc: "Over 1080 learners actively engaged in peer-to-peer knowledge sharing and teamwork-driven projects."
            },
            {
              iconClass: "fa-solid fa-person-chalkboard",
              title: "Facilitators & Mentors",
              desc: "150 expert mentors and facilitators guiding students with hands-on training and personalized learning experiences."
            },
            {
              iconClass: "fa-solid fa-flask-vial",
              title: "Innovation Labs",
              desc: "45 advanced innovation labs encouraging experimentation, creativity, and real-world problem solving."
            }
          ].map(({ iconClass, title, desc }, idx) => (
            <div key={idx} className="ecards">
              <div className="eicons">
                <i className={iconClass}></i>
              </div>
              <h3>{title}</h3>
              <div className="eicons-para">
                <p>{desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="btn-container">
            <Link to="/elrn-btn" className="more-btn">EXPLORE MORE</Link>
        </div>
      </section>
  );
}
export default Elearning;