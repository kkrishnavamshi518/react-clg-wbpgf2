import React from "react";
import "./App.css";
import { HashRouter as Router, Routes, Route, useLocation } from "react-router-dom";
import HomePage from "./components/HomePage";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Banner from "./components/Banner";
import Welcome from "./components/Welcome";
import Activities from "./components/Activities";
import Elearning from "./components/Elearning";
import Gallery from "./components/Gallery";
import FbPage from "./components/FbPage";
import LkPage from "./components/LkPage";
import GdPage from "./components/GdPage";
import CnPage from "./components/CnPage";
import Dashboard from "./components/Dashboard";
import Admissions from "./components/Admissions";
import Awards from "./components/Awards";
import Results from "./components/Results";
import Notices from "./components/Notices";
import AdmitCard from "./components/AdmitCard";
function AppContent() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<><Banner/><Welcome/></>} />
      <Route path="/dashboard" element={<><Dashboard/></>} />
      <Route path="/academics" element={<><Activities/><Elearning/></>} />
      <Route path="/act-btn" element={<><Activities/></>} />
      <Route path="/elrn-btn" element={<><Elearning/></>} />
      <Route path="/alumni" element={<><Gallery/></>} />
      <Route path="/contact-inf" element={<><CnPage/></>} />
      <Route path="/fb" element={<><FbPage/></>} />
      <Route path="/lk" element={<><LkPage/></>} />
      <Route path="/gd" element={<><GdPage/></>} />
      <Route path="/*" element={<HomePage />} />
      <Route path="/admissions" element={<><Admissions/></>} />
      <Route path="/awards" element={<><Awards/></>} />
      <Route path="/results" element={<><Results/></>} />
      <Route path="/notices" element={<><Notices/></>} />
      <Route path="/admit-card" element={<><AdmitCard/></>} />
    </Routes>
  );
}
function InnerApp() {
  const location = useLocation();
  if (location.pathname === "/" || location.pathname === "/home") {
    return <HomePage/>;
  }
  return (
    <AppContent/>
  );
}
function App() {
  return (
    <Router>
      <Header/>
      <InnerApp/>
      <Footer/>
    </Router>
  );
}
export default App;