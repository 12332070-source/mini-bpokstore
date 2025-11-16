import React from "react";
import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact-container">
      <div className="contact-card">
        <h1 className="contact-title">Contact Us</h1>
        <form className="contact-form">
          <input type="text" placeholder="Enter Your Name" className="contact-input" />
          <input type="email" placeholder="Enter Your Email" className="contact-input" />
          <textarea placeholder="Enter Your Message" className="contact-textarea"></textarea>
          <button type="submit" className="contact-button">Send</button>
        </form>
      </div>
    </div>
  );
};

export default Contact;
