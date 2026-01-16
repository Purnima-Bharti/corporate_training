import React, { useEffect, useState } from "react";
import axios from "axios";
import "../Css/ServicePage.css";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import Instructorimage from "../Assets/myimage.jpg";
import Navbar from "./Navbar";
import Footer from "./Footer";

const ServicesPage = () => {
    const [services, setServices] = useState([]);
    const [loading, setLoading] = useState(true);

    // ✅ Fetch services from backend
    useEffect(() => {
        const fetchServices = async () => {
            try {
                const { data } = await axios.get("https://coachckc.com/api/services");
                console.log("Fetched Data:", data);
                setServices(Array.isArray(data) ? data : data.services || []);
            }
            catch (error) {
                console.error("Error fetching services:", error);
            } finally {
                setLoading(false);
            }
        };

        fetchServices();
    }, []);

    return (
        <div className="services-container">
            {/* ✅ SEO Meta Tags */}
            <Helmet>
                <title>Coach CKC | Services</title>
                <meta
                    name="description"
                    content="Coach CKC provides expert-led corporate training, college workshops, and career development services. Explore our soft skills and technical training programs."
                />
                <meta
                    name="keywords"
                    content="Coach CKC, Corporate Training, College Training, Soft Skills, Technical Skills, Career Development, Workshops, Professional Training"
                />
                <meta name="purnima bharti" content="Coach CKC" />

                {/* ✅ Open Graph */}
                <meta
                    property="og:title"
                    content="Coach CKC | Corporate & College Training Services"
                />
                <meta
                    property="og:description"
                    content="Empowering students and professionals through soft skills & technical training programs."
                />
                <meta property="og:type" content="website" />
                <meta
                    property="og:url"
                    content="https://yourwebsite.com/services"
                />
                <meta
                    property="og:image"
                    content="https://yourwebsite.com/coach-ckc-og-image.jpg"
                />

                {/* ✅ Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta
                    name="twitter:title"
                    content="Coach CKC | Training & Services"
                />
                <meta
                    name="twitter:description"
                    content="Professional corporate & college training programs by Coach CKC."
                />
                <meta
                    name="twitter:image"
                    content="https://yourwebsite.com/coach-ckc-og-image.jpg"
                />

                {/* ✅ Canonical URL */}
                <link rel="canonical" href="https://yourwebsite.com/services" />
            </Helmet>
            <nav>
                <Navbar/>
            </nav>
            {/* ✅ Hero Section */}
            <header className="hero-section">
                <img src={Instructorimage} alt="instructor" id="instructorimg" />
                <h1>Training & Services by Coach CKC</h1>
                <p>
                    Discover our professional training programs designed for{" "}
                    <strong>corporates, colleges, and individuals</strong> to boost skills
                    and career growth.
                </p>
            </header>

            <main>
                <h2 id="service-head">Software services</h2>
                {/* ✅ Services List */}
                <section className="services-grid">
                    {loading ? (
                        <p>Loading services...</p>
                    ) : services.length > 0 ? (
                        services.map((service) => (
                            <article key={service._id} className="service-card">
                                <img
                                    src={service.image || "https://via.placeholder.com/400"}
                                    alt={service.title || "Coach CKC Service"}
                                    loading="lazy"
                                />
                                <div className="service-content">
                                    <h2>{service.title}</h2>
                                    {service.subtitle && <h3>{service.subtitle}</h3>}
                                    <p>{service.description || "Detailed description coming soon."}</p>
                                    <Link
                                        to="https://calendly.com/cancodit/one-to-one-meeting"
                                        aria-label={`Book appointment for ${service.title}`}
                                    >
                                        <button className="cta-btn">Book Appointment</button>
                                    </Link>
                                </div>
                            </article>
                        ))
                    ) : (
                        <p>No services available at the moment.</p>
                    )}
                </section>
            </main>
            <footer>
                <Footer/>
            </footer>
        </div>
    );
};

export default ServicesPage;
