import React, { useEffect } from "react";
import AOS from "aos";
// import "aos/dist/aos.css";
import "../Css/TrainingPage.css";
import TrainingSection from "./TrainingSection";
import trainPgeImg from "../Assets/trainingpageimg.png"
import Navbar from "./Navbar";
import Footer from "./Footer";



const testimonials = [
    {
        id: 1,
        name: "Priya Sharma",
        feedback:
            "The best decision I made! The mentors are supportive and the projects gave me real confidence.",
        image:
            "https://static.vecteezy.com/system/resources/previews/035/230/646/large_2x/ai-generated-professional-woman-in-front-of-blurred-background-with-other-employees-best-candidate-concept-photo.jpg",
    },
    {
        id: 2,
        name: "Arjun Mehta",
        feedback:
            "I landed my first IT job within weeks of completing the training. Highly recommend!",
        image:
            "https://www.shutterstock.com/image-photo/portrait-young-investor-banker-workplace-260nw-2364566447.jpg",
    },
    {
        id: 3,
        name: "Neha Verma",
        feedback:
            "Flexible classes and amazing support system. Perfect for working professionals like me.",
        image:
            "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRBBygkaBv7p2xuxabCdHP6NoD9QdlqXGhLBw&s",
    },
];



const TrainingPage = () => {

    //==============for animation==================
    useEffect(() => {
        AOS.init({
            duration: 1000,
            once: true,
            easing: "ease-in-out",
        });
    }, []);

    return (
        <div className="training-container">
            {/* calling navbar */}
            <nav>
                <Navbar />
            </nav>
            {/* Hero Section */}
            <section className="training-hero">
                <img
                    src={trainPgeImg}
                    alt="Training Banner"
                    className="hero-img"
                />
                <div className="hero-text">
                    <h1>Transform Your Career with Our Training</h1>
                    <p>
                        Learn the latest technologies, gain hands-on experience, and build a
                        career-ready skillset with expert mentorship and real-world projects.
                    </p>
                </div>
            </section>
            <TrainingSection />

            {/* Why Choose Us */}
            <section className="why-choose" data-aos="fade-up">
                <h2 className="section-title">🌟 Why Choose Our Training?</h2>
                <p className="section-subtitle">
                    We are committed to providing top-notch training that combines <strong>quality learning</strong>
                    with <strong>career success</strong>. Here’s why learners love us:
                </p>

                <div className="choose-grid">
                    <div className="choose-card">
                        <img src="https://img.icons8.com/color/96/teacher.png" alt="Mentors" />
                        <h3>Expert Mentors</h3>
                        <p>Learn from industry professionals with years of teaching experience.</p>
                    </div>
                    <div className="choose-card">
                        <img src="https://img.icons8.com/color/96/project.png" alt="Projects" />
                        <h3>Hands-On Projects</h3>
                        <p>Work on practical assignments & live projects to boost your confidence.</p>
                    </div>
                    <div className="choose-card">
                        <img src="https://img.icons8.com/color/96/online-support.png" alt="Flexible" />
                        <h3>Flexible Learning</h3>
                        <p>Online & Offline options with recordings – perfect for students & professionals.</p>
                    </div>
                    <div className="choose-card">
                        <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS06R25JzfrSeMqPnG_6oJvNZLH9o_EFvoBtQ&s" alt="Career" />
                        <h3>Career Support</h3>
                        <p>Get guidance on resume, interviews & placements with our expert support team.</p>
                    </div>
                </div>
            </section>



            {/* Who Can Attend */}
            <section className="training-section alt-bg" data-aos="fade-right">
                <h2 id="train-sec-head">👩‍🎓 Who Can Attend?</h2>
                <div className="attend-section">
                    <img
                        src="https://images.unsplash.com/photo-1596495577886-d920f1fb7238?q=80&w=1000&auto=format&fit=crop"
                        alt="Students"
                    />
                    <ul className="training-list">
                        <li>Students preparing for IT careers</li>
                        <li>Fresh graduates looking to upgrade skills</li>
                        <li>Working professionals switching careers</li>
                        <li>Entrepreneurs & freelancers exploring tech</li>
                    </ul>
                </div>
            </section>

            {/* Training Format */}
            <section className="training-pge-section" data-aos="zoom-in">
                <h2 id="training-pge-section-head">📘 Training Format</h2>
                <div className="attend-section">
                    <img
                        src="https://images.unsplash.com/photo-1556761175-4b46a572b786?q=80&w=1400&…"
                        alt="Training Format"
                    />
                    <div className="training-format">
                        <ul className="training-list">
                            <li><strong>Mode:</strong> Online</li>
                            <li><strong>Schedule:</strong> Weekday & Weekend batches available</li>
                            <li><strong>Learning Style:</strong> Interactive sessions + Recorded lectures</li>
                            <li><strong>Support:</strong> 24/7 doubt-solving & mentorship guidance</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Duration & Fees */}
            <section className="training-fee alt-bg" data-aos="flip-up">
                <h2>⏳ Duration & Fees</h2>
                <p className="duration">
                    Our training programs typically run from <strong>3 to 6 months</strong>,
                    depending on the chosen course and level. Fees are structured to be
                    affordable, with <strong>flexible installment options</strong>.
                </p>
            </section>

            {/* Testimonials */}
            <section className="training-testimonial">
                <h2>💬 What Our Learners Say</h2>
                <div className="testimonial-grid">
                    {testimonials.map((t) => (
                        <div key={t.id} className="testimonial-card">
                            <img src={t.image} alt={t.name} />
                            <p>"{t.feedback}"</p>
                            <h4>— {t.name}</h4>
                        </div>
                    ))}
                </div>
            </section>

            {/* Call to Action */}
            <section className="cta-section" data-aos="flip-up">
                <h2>🔥 Ready to Start Your Journey?</h2>
                <p>
                    Don’t wait for the right time — <b>create it with us</b>. Join our
                    training today and build a successful career!
                </p>
                <button className="cta-btn">Join Now</button>
            </section>
            {/* calling footer */}
            <footer>
                <Footer/>
            </footer>
        </div>

    );
};

export default TrainingPage;
