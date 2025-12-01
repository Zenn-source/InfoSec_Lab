import React from "react";
import "../Styles/Footer.css";
import { Link } from "react-router-dom";

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <div className="footer">
      <p>
        &copy; <span id="year">{currentYear}</span> All rights Reserved.
      </p>
    </div>
  );
}

export default Footer;
