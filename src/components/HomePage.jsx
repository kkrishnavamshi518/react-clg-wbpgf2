import React from "react";
import Banner from "./Banner";
import Welcome from "./Welcome";
import Dashboard from "./Dashboard";
import Activities from "./Activities";
import Elearning from "./Elearning";
import Gallery from "./Gallery";
function HomePage() {
  return (
    <>
      <Banner/>
      <Welcome />
      <Dashboard />
      <Activities />
      <Elearning />
      <Gallery/>
    </>
  );
}
export default HomePage;