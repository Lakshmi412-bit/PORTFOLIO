import React, { useState, useEffect } from "react";
import "./Hero.css";

function Hero() {
  const titles = ["Data Science Student", "Full Stack Developer", "Web Developer", "AI/ML Enthusiast"];
  const typingSpeed = 100; // milliseconds per character
  const pauseDuration = 1500; // pause before deleting

  const [displayedText, setDisplayedText] = useState("");
  const [titleIndex, setTitleIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    let timer;

    const currentTitle = titles[titleIndex];

    if (!isDeleting && displayedText.length < currentTitle.length) {
      // typing forward
      timer = setTimeout(() => {
        setDisplayedText(currentTitle.slice(0, displayedText.length + 1));
      }, typingSpeed);
    } else if (isDeleting && displayedText.length > 0) {
      // deleting
      timer = setTimeout(() => {
        setDisplayedText(currentTitle.slice(0, displayedText.length - 1));
      }, typingSpeed / 2);
    } else if (!isDeleting && displayedText.length === currentTitle.length) {
      // pause before deleting
      timer = setTimeout(() => setIsDeleting(true), pauseDuration);
    } else if (isDeleting && displayedText.length === 0) {
      // move to next title
      setIsDeleting(false);
      setTitleIndex((prev) => (prev + 1) % titles.length);
    }

    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, titleIndex]);

  return (
    <section id="hero" className="hero">
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1>
          Hello, I am <span>Naga Sai Lakshmi</span> 👋🏻
        </h1>
        <h2 className="hero-title">{displayedText}<span className="cursor">|</span></h2>
        <div className="hero-buttons">
          <a href="#contact" className="btn contact-btn">
            Contact Me
          </a>
          <a
            href="/Updated-cv.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="btn resume-btn"
          >
            View Resume
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
