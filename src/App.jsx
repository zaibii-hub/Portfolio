import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Components/Navbar";
import Hero from "./Components/Hero";
import About from "./Components/About";
import Skills from "./Components/Skills";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";
import Login from "./Pages/Login";
import Signup from "./Pages/Signup"; // 👈 Ensure this file exists in src/pages/

const Home = () => {
  return (
    <>
      <Hero />
      <About />
      <Skills />
      <Contact />
    </>
  );
};

function App() {
  return (
    <BrowserRouter>
      <div className="bg-black min-h-screen flex flex-col text-white font-sans">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            {/* Home Page Route */}
            <Route path="/" element={<Home />} />
            
            {/* Login Page Route */}
            <Route path="/login" element={<Login />} />
            
            {/* Signup Page Route */}
            <Route path="/signup" element={<Signup />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;