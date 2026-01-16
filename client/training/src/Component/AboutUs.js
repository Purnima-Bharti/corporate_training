import React from "react";
import "../Css/AboutUs.css";
import { Helmet } from "react-helmet-async";
import img1 from "../Assets/myimage.jpg";

const AboutUs = () => {
  return (
    <div className="about-container">
      {/* ✅ SEO Meta Tags */}
      <Helmet>
        <title>About Us | Coach CKC Training</title>
        <meta
          name="description"
          content="Coach CKC offers professional training programs to empower students and professionals with the latest technology skills. Learn, grow, and succeed with us!"
        />
        <meta name="keywords" content="Coach CKC, Training, Courses, Technology, Professional Development" />
        <meta name="author" content="Coach CKC" />
      </Helmet>

      {/* ✅ Hero Section */}
      <section className="hero-sectio">
        <img
          src="https://t4.ftcdn.net/jpg/16/31/06/29/360_F_1631062977_EA74HfwreKDAPU0LzJJVQEFQWXuAwCS2.jpg" // Replace with your image
          alt="Coach CKC Team"
          className="hero-image"
        />
        <div className="hero-text">
          <h1>About Coach CKC</h1>
          <p>
            At Coach CKC, we empower learners with practical skills and expert guidance in programming, AI, and professional development. Our mission is to transform knowledge into action, helping students and professionals achieve their dreams.
          </p>
        </div>
      </section>

      {/* ✅ Mission & Vision */}
      <section className="mission-vision">
        <div className="mission">
          <h2>🎯 Our Mission</h2>
          <p>
            To provide high-quality training that bridges the gap between theoretical knowledge and real-world application, enabling our learners to excel in their careers.
          </p>
        </div>
        <div className="vision">
          <h2>🌟 Our Vision</h2>
          <p>
            To become a leading educational platform that inspires innovation, encourages lifelong learning, and nurtures the next generation of tech leaders.
          </p>
        </div>
      </section>

      {/* ✅ Team Section */}
      <section className="team-section">
        <h2>👨‍🏫 Meet Our Mentor</h2>
        <div className="team-cards">
          <div className="team-card">
            <img
              src={img1}
              alt="PURNIMA BHARTI"
            />
            <h3>PURNIMA BHARTI</h3>
            <p>Expert in Programming Languages & Software Development</p>
          </div>
          
          {/* Add more team members here */}
        </div>
      </section>

      {/* ✅ Footer */}
      <footer>
        <p>© {new Date().getFullYear()} Coach CKC. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default AboutUs;
