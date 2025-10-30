import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      © {new Date().getFullYear()} AI Job Market — Built for Collaboration 💡
    </footer>
  );
}

export default Footer;
