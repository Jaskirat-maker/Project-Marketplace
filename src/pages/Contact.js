import React from "react";
import "./Contact.css";

function Contact() {
  return (
    <div className="contact-page">
      <h3 className="section-title">📬 Contact Us</h3>
      <form className="contact-form">
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Your Email" />
        <textarea placeholder="Write your message..."></textarea>
        <button type="submit">Send Message</button>
      </form>
    </div>
  );
}

export default Contact;
