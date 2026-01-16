import React, { useState, useEffect } from "react";
import axios from "axios";
import AOS from "aos";
import "aos/dist/aos.css"; // Import AOS styles
import imgs1 from "../Assets/imgs1.jpg";
import imgs2 from "../Assets/imgs2.jpg";
import imgs3 from "../Assets/imgs3.jpg";
import imgs4 from "../Assets/imgs4.jpg";
import imgs5 from "../Assets/imgs5.jpg";
import imgs6 from "../Assets/imgs6.jpg";
import "../Css/TrainingShowcase.css";

// import Instructor from "./Instructor";
import { Helmet } from "react-helmet-async";
import Footer from "./Footer";
import Navbar from "./Navbar";

//==============================================
export default function TrainingShowcase() {
    const [tab, setTab] = useState("all");
    const [trainings, setTrainings] = useState([]);
    const [loading, setLoading] = useState(true);

    const galleryImages = [imgs1, imgs2, imgs3, imgs4, imgs5, imgs6];

    //=============for AOS==============
    useEffect(() => {
        // ✅ Initialize AOS
        AOS.init({ duration: 1000, once: true, easing: "ease-in-out" });
    }, []);


    useEffect(() => {
        const fetchTrainings = async () => {
            try {
                const res = await axios.get("https://coachckc.com/api/softskills");
                setTrainings(res.data);
                setLoading(false);
            }
            catch (err) {
                console.error(err);
                setLoading(false);
            }
        };

        fetchTrainings();
    }, []);

    const filtered =
        tab === "all" ? trainings : trainings.filter((t) => t.category === tab);

    if (loading) return <p className="loading">Loading trainings...</p>;

    return (
        <main className="training-showcse-section">
            {/* ✅ SEO Metadata */}
            <Helmet>
                <title>Coach CKC | Corporate, College & Soft Skill Training</title>
                <meta
                    name="description"
                    content="Coach CKC provides corporate training, college workshops, and soft-skill modules like public speaking, communication, and professional development."
                />
                <meta
                    name="keywords"
                    content="Coach CKC, corporate training, college workshops, soft skills, MERN stack, Android training, public speaking"
                />
                <meta property="og:title" content="Coach CKC Training Programs" />
                <meta
                    property="og:description"
                    content="Explore corporate and college training programs with Coach CKC, including MERN stack, Android, and soft skill workshops."
                />
                <meta property="og:type" content="website" />
                <meta property="og:url" content="https://coachckc.com/trainings" />
                <meta
                    property="og:image"
                    content="https://coachckc.com/preview-training.jpg"
                />
                <link rel="canonical" href="https://coachckc.com/trainings" />
            </Helmet>

            <nav>
                <Navbar/>
            </nav>
            <div className="train-sec-container">
            
                <header className="section-header">
                    <h1>Corporate & College Training</h1>
                    <p>
                        Professional corporate training programs, interactive college
                        workshops, and focused soft-skill modules like Public Speaking and
                        Communication Skills.
                    </p>
                </header>

                {/* ✅ SEO-friendly Tabs */}
                <nav className="tabs" aria-label="Training Categories">
                    {["all", "corporate", "college", "softskill"].map((key) => (
                        <button
                            key={key}
                            onClick={() => setTab(key)}
                            className={tab === key ? "tab active" : "tab"}
                            aria-pressed={tab === key}
                        >
                            {key.charAt(0).toUpperCase() + key.slice(1)}
                        </button>
                    ))}
                </nav>

                {/* ✅ Training Cards */}
                <section className="grid" aria-label="Training Programs">
                    {filtered.map((course) => (
                        <article key={course._id} className="card">
                            <div className="card-image">
                                <img
                                    src={course.image}
                                    alt={`${course.title} training`}
                                    loading="lazy"
                                />
                                <div className="badge">
                                    {course.category?.toUpperCase()}
                                </div>
                            </div>
                            <div className="card-body">
                                <h2>{course.title}</h2>
                                <p>{course.subtitle}</p>
                                <div className="actions">
                                    <button
                                        className="btn secondary"
                                        onClick={() =>
                                            alert(
                                                "✅ Thanks for reaching out!\n📞 WhatsApp: +91 9162352333"
                                            )
                                        }
                                    >
                                        Contact us
                                    </button>
                                </div>
                            </div>
                        </article>
                    ))}
                </section>

                {/* ✅ Instructor Section */}
                {/* <Instructor /> */}


                {/* ✅ Gallery Section with AOS animation */}
                <section className="gallery-section">
                    <h2 data-aos="fade-up">Trainer in Action</h2>
                    <div className="gallery-grid">
                        {galleryImages.map((src, i) => (
                            <img
                                key={i}
                                src={src}
                                alt={`Coach CKC training session ${i + 1}`}
                                loading="lazy"
                                data-aos="zoom-in"
                                data-aos-delay={i * 100} // delay each image slightly
                            />
                        ))}
                    </div>
                </section>
            </div>
            <footer>
                <Footer/>
            </footer>

        </main>

    );
}
