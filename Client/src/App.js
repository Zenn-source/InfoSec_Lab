import React from "react";
import "./App.css";
import Home from "./Components/Pages/Home";
import Header from "./Components/Nav/Header";
import Footer from "./Components/Nav/Footer";
import About from "./Components/Pages/About";
import Contact from "./Components/Pages/Contact";
import News from "./Components/Pages/News";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Components/Pages/Login";



function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/About" element={<About />} />
          <Route path="/News" element={<News />} />
          <Route path="/Contact" element={<Contact />} />
          <Route path="/Login" element={<Login />} />
      
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default App;
