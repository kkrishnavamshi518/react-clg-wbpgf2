import React from "react";
import { Link } from "react-router-dom";
function Activities() {
  return (
      <section className="activities">
        <h1>Our Activities</h1>
        <p>Building Confidence and Competence for Future Success</p>
        <div className="act-container">
          {[
            {
              iconClass: "fas fa-chalkboard-teacher",
              title: "Interactive Classrooms",
              desc:
                "Interactive lectures, seminars, and doubt-clearing sessions that help students strengthen concepts and improve confidence."
            },
            {
              iconClass: "fas fa-laptop-code",
              title: "Weekly Online Mock Tests",
              desc:
                "Regular practice through JEE-based online tests enables students to identify weak areas and prepare effectively for the real exam."
            },
            {
              iconClass: "fas fa-brain",
              title: "Quiz Competitions",
              desc:
                "Engaging quiz sessions that encourage teamwork, quick thinking, and deeper understanding of concepts in Physics, Chemistry, and Mathematics."
            }
          ].map(({ iconClass, title, desc }, idx) => (
            <div key={idx} className="acards">
              <div className="aicons">
                <i className={iconClass}></i>
              </div>
              <h3>{title}</h3>
              <div className="aicons-para">
                <p>{desc}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="btn-container">
          <Link to="/act-btn" className="more-btn">EXPLORE MORE</Link>
        </div>
      </section> 
  );
}
export default Activities;