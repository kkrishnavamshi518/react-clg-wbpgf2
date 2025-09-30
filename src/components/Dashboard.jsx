import React from "react";
import { useNavigate } from "react-router-dom";
function Dashboard() {
  const navigate = useNavigate();
  return (
    <section className="dashboard">
      <h1>Dashboard</h1>
      <p>Quick Access to all Important Sections</p>
      <div className="db-container">
        {[
          {
            icon: "fas fa-graduation-cap",
            title: "Admissions",
            description: "Apply for courses and manage your enrollment easily.",
            path: "/admissions",
          },
          {
            icon: "fas fa-award",
            title: "Awards & Achievements",
            description: "Check our student achievements and awards gallery.",
            path: "/awards",
          },
          {
            icon: "fas fa-file-alt",
            title: "Results",
            description: "View your exam results and progress reports online.",
            path: "/results",
          },
          {
            icon: "fas fa-globe",
            title: "Circular Notices",
            description: "Stay updated with latest notices and announcements.",
            path: "/notices",
          },
          {
            icon: "fas fa-id-card",
            title: "Download Admit Card",
            description: "Download your admit card for upcoming examinations.",
            path: "/admit-card",
          },
        ].map(({ icon, title, description, path }, idx) => (
          <div key={idx} className="dbcards" style={{ cursor: "pointer" }} onClick={() => navigate(path)} >
            <div className="dbicons">
              <i className={icon}></i>
            </div>
            <div className="dbicons-para">
              <h3>{title}</h3>
              <p>{description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
export default Dashboard;