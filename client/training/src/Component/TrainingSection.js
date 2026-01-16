import React, { useEffect, useState } from "react";
import "../Css/TrainingSection.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";

const TrainingSection = () => {
  const [courses, setCourses] = useState([]);
  const navigate = useNavigate();

  // Fetch from backend API
  useEffect(() => {
    axios
      .get("https://coachckc.com/api/trainings") 

      .then((res) => setCourses(res.data))
      .catch((err) => console.error("Error fetching trainings:", err));
  }, []);

  // Generate schema.org structured data dynamically
  const generateSchema = () => {
    return {
      "@context": "https://schema.org",
      "@type": "ItemList",
      "itemListElement": courses.map((course, index) => ({
        "@type": "Course",
        "position": index + 1,
        "name": course.title,
        "description": course.description,
        "provider": {
          "@type": "Organization",
          "name": "Coach CKC",
          "url": "https://www.coachckc.com"
        }
      }))
    };
  };

  return (
    <section className="training-section" aria-label="Training Programs">
      <div className="container">
        <h2 className="section-title">Our Training Programs</h2>
        <p className="section-subtitle">
          Explore professional IT courses by <strong>Coach CKC</strong> to boost your career in 
          <em> MERN Stack, Android, AI, and more</em>.
        </p>

        {/* Inject JSON-LD Schema for SEO */}
        <script type="application/ld+json">
          {JSON.stringify(generateSchema())}
        </script>

        <div className="courses-grid">
          {courses.map((course) => (
            <article
              key={course._id}
              className="course-card"
              itemScope
              itemType="https://schema.org/Course"
            >
              <img
                src={course.image}
                alt={`Course on ${course.title} - ${course.level} Level`}
                className="course-image"
                loading="lazy"
              />
              <h3 className="course-title" itemProp="name">
                {course.title}
              </h3>
              <p className="course-description" itemProp="description">
                {course.description}
              </p>

              <div className="course-details">
                <p>
                  <strong>⏳ Duration:</strong>{" "}
                  <span itemProp="timeRequired">{course.duration}</span>
                </p>
                <p>
                  <strong>📖 Level:</strong>{" "}
                  <span itemProp="educationalLevel">{course.level}</span>
                </p>
                <p>
                  <strong>💰 Price:</strong>{" "}
                  <span itemProp="offers">{course.price}</span>
                </p>
                <p>
                  <strong>⭐ Rating:</strong>{" "}
                  <span itemProp="aggregateRating">{course.rating}</span>
                </p>
              </div>

              <button
                className="enroll-btn"
                aria-label={`Enroll now in ${course.title}`}
                onClick={() => navigate(`/trainings/${course._id}/syllabus`)}
              >
                Enroll Now
              </button>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrainingSection;
