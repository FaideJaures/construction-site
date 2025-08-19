import React from "react";
import "./App.css";
import Header from "./components/Header.jsx";
import Hero from "./components/Hero.jsx";
import BoastSection from "./components/BoastSection.jsx";
import ServicesSection from "./components/ServicesSection.jsx";
import NumbersSection from "./components/NumbersSection.jsx";
import ProjectsSection from "./components/ProjectsSection.jsx";
import ContactSection from "./components/ContactSection.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <BoastSection />
        <ServicesSection />
        <NumbersSection />
        <ProjectsSection />
        <div
        id="about"
          style={{
            minHeight: "100vh",
            fontSize: "4rem",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          About us (Awaiting content)
        </div>
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
