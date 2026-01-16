import React from "react";
import { Route, Routes } from "react-router-dom";
import { Helmet } from "react-helmet-async";
import App from "../App";
import TrainingShowcase from "./TrainingShowcase";
import TrainingPage from "./TrainingPage";
import Contact from "./Contact";
import TrainingSection from "./TrainingSection";
import SyllabusDetail from "./SyllabusDetail";
import Services from "./Services"
import OnlineTraining from "./OnlineTraining"
import CorporteCollge from "./CorporteCollge"
import Instructor from "./Instructor";
import Terms from "./Terms";
import Privacy from "./Privacy";
import Refund from "./Refund";
import AboutUs from "./AboutUs";


function RouterPage() {
  return (
    <div>
      {/* Global SEO Meta Tags */}
      <Helmet>
        <title>Coach CKC - Soft Skills & Technical Training</title>
        <meta
          name="description"
          content="Coach CKC offers professional training programs and services in soft skills, technical skills, and career development. Explore our courses and book appointments."
        />
        <meta
          name="keywords"
          content="Coach CKC, Soft Skills Training, Technical Training, Career Development, Professional Services, Training Programs"
        />
        <meta name="author" content="Coach CKC" />

        {/* Open Graph / Social Sharing */}
        <meta property="og:title" content="Coach CKC - Training & Services" />
        <meta
          property="og:description"
          content="Empower yourself with Coach CKC's expert-led soft skills and technical training programs. Book appointments and start learning today!"
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://yourwebsite.com" />
        <meta property="og:image" content="https://yourwebsite.com/coach-ckc-og-image.jpg" />
      </Helmet>

      {/* Routes */}
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/home" element={<App />} />
        <Route path="/online-training" element={<OnlineTraining />} />
        <Route path="/services" element={<Services />} />
        <Route path="/corporate-college-training" element={<CorporteCollge />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/trainings" element={<TrainingSection />} />
        <Route path="/trainings/:id/syllabus" element={<SyllabusDetail />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/refund" element={<Refund />} />
        <Route path="/aboutus" element={<AboutUs/>} />
      </Routes>
    </div>
  );
}

export default RouterPage;
