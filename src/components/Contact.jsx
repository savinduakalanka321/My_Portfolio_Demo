import React, { useState } from "react";
import "./Contact.css";

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you, ${formData.name}! Your message has been received.`);
    setFormData({ name: "", email: "", message: "" });
  };

  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <h2>Contact Me</h2>
        <p>If you want to work together or just say hi, feel free to send me a message!</p>

        <div className="contact-content">
          {/* Contact Form */}
          <form className="contact-form" onSubmit={handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Your Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <input
              type="email"
              name="email"
              placeholder="Your Email"
              value={formData.email}
              onChange={handleChange}
              required
            />
            <textarea
              name="message"
              placeholder="Your Message"
              value={formData.message}
              onChange={handleChange}
              required
            ></textarea>
            <button type="submit">Send Message</button>
          </form>

          {/* Contact Info / Social Links */}
          <div className="contact-info">
            <h3>Other Ways to Reach Me</h3>
            <p>Email: <a href="mailto:savindu@example.com">savindu@example.com</a></p>
            <p>GitHub: <a href="https://github.com/savindu-alakanka" target="_blank" rel="noopener noreferrer">github.com/savindu-alakanka</a></p>
            <p>LinkedIn: <a href="https://linkedin.com/in/savindu-alakanka" target="_blank" rel="noopener noreferrer">linkedin.com/in/savindu-alakanka</a></p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
