import React, { useState } from "react";
import "./Contact.css";
import { FaEnvelope, FaMapMarkerAlt, FaBriefcase, FaPaperPlane } from "react-icons/fa";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent page reload

    try {
      const response = await fetch("http://localhost:5000/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ name, email, message }),
      });

      const data = await response.json();
      alert(data.message); // Success popup

      // Clear form
      setName("");
      setEmail("");
      setMessage("");
    } catch (error) {
      alert("Failed to send message"); // Error popup
      console.error(error);
    }
  };

  return (
    <section id="contact" className="contact-section">
      <h2 className="contact-title">Let's Connect</h2>

      <div className="contact-wrapper">
        {/* LEFT SIDE */}
        <div className="contact-info">
          <div className="info-card">
            <FaEnvelope className="info-icon" />
            <div>
              <h4>Email</h4>
              <p>lakshminagasai296@gmail.com</p>
            </div>
          </div>

          <div className="info-card">
            <FaMapMarkerAlt className="info-icon" />
            <div>
              <h4>Location</h4>
              <p>Hyderabad, India</p>
            </div>
          </div>

          <div className="info-card">
            <FaBriefcase className="info-icon" />
            <div>
              <h4>Inquiries</h4>
              <p>Contact me for Data Science and AI/ML collaboration opportunities</p>
            </div>
          </div>
        </div>

        {/* RIGHT SIDE */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <textarea
            placeholder="Your Message"
            rows="5"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          />

          <button type="submit">
            <FaPaperPlane /> Send Message
          </button>
        </form>
      </div>
    </section>
  );
}

export default Contact;
