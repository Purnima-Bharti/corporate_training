import "../Css/Instructor.css";
import img1 from "../Assets/instructor.jpg";
import { useEffect, useRef, useState } from "react";


const Instructor = () => {
  const instructorData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Chandan Kumar Choudhary",
    "jobTitle": "Leadership Coach, Corporate Trainer, Author",
    "image": "https://yourwebsite.com/assets/instructor.jpg",
    "description": "Chandan Kumar Choudhary is a Leadership Coach, Management Trainer, Internship Trainer, and Author. He has influenced over 600,000 people through seminars, coaching, and projects.",
    "sameAs": [
      "https://www.linkedin.com/in/chandn-kumar-choudhary-a0225b208/",
      "https://www.instagram.com/coach.ckc",
      "https://www.facebook.com/",
      "https://twitter.com/"
    ]
  };

  const [isVisible, setIsVisible] = useState(false);
  const instructorRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (instructorRef.current) {
      observer.observe(instructorRef.current);
    }

    return () => observer.disconnect();
  }, []);



  return (
    <section ref={instructorRef} className="instructor-container" aria-label="Instructor Profile">
      {/* JSON-LD for structured data */}
      <script type="application/ld+json">
        {JSON.stringify(instructorData)}
      </script>

      {/* Left Info */}
      <div className="instructor-left">
        <header>
          <h1 className="instructor-label">INSTRUCTOR</h1>
          <h2 className="instructor-name" itemProp="name">
            Chandan Kumar Choudhary
          </h2>
          <p className="instructor-role" itemProp="jobTitle">
            Leadership Coach, Corporate Trainer, Author
          </p>
        </header>

        {/* Stats */}
        <div className="instructor-stats">
          <div>
            <h3>1000+</h3>
            <p>Total learners</p>
          </div>
          <div>
            <h3>100+</h3>
            <p>Reviews</p>
          </div>
        </div>

        {/* About Me */}
        <div className="about-me">
          <h3>Introduction</h3>
          <p>
            <strong>
              Chandan Kumar Choudhary is an accomplished Leadership Coach, Corporate Trainer,
              Certified NLP Practitioner, and Author with over a decade of experience in empowering
              individuals and organizations through transformational learning and mindset mastery.
            </strong>
          </p>
          {/* 🧠 NLP Practitioner Section */}
          <ul className="nlp-highlights">
            <li>
              <strong>Certified NLP (Neuro-Linguistic Programming) Practitioner</strong> helping individuals overcome
              <span className="highlight"> stress, anxiety, depression,</span> and emotional blocks through practical
              mindset transformation.
            </li>
            <li>
              <strong>Specializes in Timeline Therapy, Past Regression, and Trauma Healing</strong> — guiding learners
              to release <span className="highlight">negative emotions</span> and reframe limiting experiences.
            </li>
            <li>
              <strong>Uses NLP techniques</strong> to help clients <span className="highlight">reprogram their subconscious patterns</span>,
              build confidence, and rediscover <span className="highlight">clarity and purpose.</span>
            </li>
          </ul>
          <p>
            He has successfully trained and mentored over <b>600,000 professionals, students,
              and entrepreneurs</b> through impactful workshops, leadership programs, and corporate sessions
            across India.
          </p>
          <p>
            As the founder and lead mentor at <strong>Coach CKC</strong>, he blends practical corporate insights
            with interactive, hands-on teaching methods that focus on communication mastery,
            strategic thinking, and personal growth.
          </p>
          <p>
            His expertise spans <em>Leadership Development, Business Growth Strategies, Sales & Marketing,
              Public Speaking, and Full Stack Development (MERN Stack)</em>.
          </p>
          <p>
            Known for his engaging communication and deep understanding of human potential,
            Chandan's mission is to help individuals unlock their confidence, enhance their
            professional skills, and achieve sustainable career success.
          </p>
        </div>
      </div>

      {/* Right Side Profile */}
      <div className="instructor-right">
        <figure>
          <img
            src={img1}
            alt="Chandan Kumar Choudhary - Leadership Coach and Corporate Trainer"
            className="instructor-photo"
            itemProp="image"
          />
          <figcaption className="sr-only">
            Chandan Kumar Choudhary, Leadership Coach and Corporate Trainer
          </figcaption>
        </figure>

        {/* Social Links */}
        <div className="social-icons">
          <a
            href="https://facebook.com"
            aria-label="Facebook profile of Chandan Kumar Choudhary"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="https://img.icons8.com/color/48/000000/facebook.png"
              alt="Facebook"
            />
          </a>
          <a
            href="https://www.linkedin.com/in/chandn-kumar-choudhary-a0225b208/"
            aria-label="LinkedIn profile of Chandan Kumar Choudhary"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="https://img.icons8.com/color/48/000000/linkedin.png"
              alt="LinkedIn"
            />
          </a>
          <a
            href="https://www.instagram.com/coach.ckc?igsh=cm5pcHcwcWdlczRz"
            aria-label="Instagram profile of Chandan Kumar Choudhary"
            target="_blank"
            rel="noopener noreferrer"
          >
            <img
              src="https://img.icons8.com/color/48/000000/instagram-new.png"
              alt="Instagram"
            />
          </a>
        </div>
      </div>
    </section>
  );
};

export default Instructor;
