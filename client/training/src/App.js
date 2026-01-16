import './App.css';
import Contact from './Component/Contact';
import Footer from './Component/Footer';
// import Hero from './Component/Hero';
import Instructor from './Component/Instructor';
import Navbar from './Component/Navbar';
import ServicesBar from './Component/Servicebar';
import ServicePage from './Component/ServicePage';
import TrainingBar from './Component/TrainingBar';
import TrainingCarousel from './Component/TrainingCarousel';
import TrainingPage from './Component/TrainingPage';
import TrainingSection from './Component/TrainingSection';
import TrainingShowcase from './Component/TrainingShowcase';

import { Helmet } from 'react-helmet-async';

function App() {
  return (
    <div className="App">
      {/* ✅ Global SEO Metadata for Coach CKC */}
      <Helmet>
        <title>Coach CKC | MERN, Android & Corporate Training</title>
        <meta
          name="description"
          content="Coach CKC offers expert-led training in MERN stack, Android app development, corporate IT programs, and college workshops. Learn, build, and grow with industry-focused skills."
        />
        <meta
          name="keywords"
          content="Coach CKC, MERN stack training, Android development, corporate training, college workshops, IT services, full stack development, programming courses"
        />

        {/* ✅ Open Graph (Social Media Preview) */}
        <meta property="og:title" content="Coach CKC | Training & Corporate Programs" />
        <meta
          property="og:description"
          content="Join Coach CKC for professional MERN stack, Android development, and corporate training. Tailored programs for students and companies."
        />
        <meta property="og:type" content="website" />
        <meta property="og:url" content="https://coachckc.com/" />
        <meta property="og:image" content="https://coachckc.com/preview.jpg" />

        {/* ✅ Twitter Card */}
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Coach CKC | MERN, Android & Corporate Training" />
        <meta
          name="twitter:description"
          content="Advance your career with Coach CKC’s expert training in MERN stack, Android, and corporate IT skills."
        />
        <meta name="twitter:image" content="https://coachckc.com/preview.jpg" />

        {/* ✅ Canonical URL */}
        <link rel="canonical" href="https://coachckc.com/" />
      </Helmet>

      {/* ✅ Website Layout */}
      <Navbar />
      <ServicesBar/>
      <TrainingBar/>
      <TrainingCarousel/>
      {/* <Hero /> */}
      <ServicePage />
      {/* <TrainingSection /> */}
      <TrainingShowcase />
      <Instructor />
      <TrainingPage />
      <Contact />
      <Footer />

    </div>
  );
}

export default App;
