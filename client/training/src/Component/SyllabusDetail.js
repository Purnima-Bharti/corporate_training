import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "../Css/SyllabusDetail.css";
import axios from "axios";
import { Helmet } from "react-helmet-async";

const SyllabusDetail = () => {
  const { id } = useParams();
  const [course, setCourse] = useState(null);
  const [agreed, setAgreed] = useState(false);
  const [loading, setLoading] = useState(false);

  // ✅ Fetch course details
  useEffect(() => {
    axios
      .get(`https://coachckc.com/api/trainings/${id}`)
      .then((res) => setCourse(res.data))
      .catch((err) => console.error("Error fetching syllabus:", err));
  }, [id]);

  // ✅ Load Razorpay Script Safely
  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) return resolve(true);

      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };

  // ✅ Razorpay Payment
  const loadRazorpay = async () => {
    if (!agreed) {
      alert("Please accept Terms & Conditions to proceed");
      return;
    }

    setLoading(true);

    const res = await loadRazorpayScript();
    if (!res) {
      alert("Razorpay SDK failed to load. Check your connection.");
      setLoading(false);
      return;
    }

    const options = {
      key: "rzp_test_RaPDg1LK9gnFQk", // TEST key (use LIVE later)
      amount: course.price * 100,
      currency: "INR",
      name: "Coach CKC",
      description: `${course.title} - Training Payment`,
      image: "https://yourwebsite.com/logo.png",

      handler: function (response) {
        alert("Payment Successful!");
        console.log("Payment Response:", response);
        // 🔜 Backend verification will be added next
      },

      prefill: {
        name: "Student Name",
        email: "student@email.com",
        contact: "9000000000",
      },

      notes: {
        courseId: course._id,
        courseTitle: course.title,
      },

      theme: {
        color: "#3399cc",
      },
    };

    const rzp = new window.Razorpay(options);

    rzp.on("payment.failed", function (response) {
      alert("Payment Failed");
      console.error(response.error);
    });

    rzp.open();
    setLoading(false);
  };

  if (!course) return <h2>Loading course details...</h2>;

  return (
    <div className="syllabus-container">
      {/* ✅ SEO Meta Tags */}
      <Helmet>
        <title>{course.title} | Coach CKC Training</title>
        <meta name="description" content={course.description} />
        <link
          rel="canonical"
          href={`https://coachckc.com/trainings/${id}`}
        />
      </Helmet>

      {/* ✅ Header */}
      <header>
        <h1>{course.title} - Syllabus</h1>
        <p>{course.description}</p>
      </header>

      {/* ✅ Syllabus */}
      <section className="syllabus-section">
        <h2>📚 Course Syllabus</h2>
        <ul>
          {course.syllabus?.length ? (
            course.syllabus.map((item, index) => (
              <li key={index}>{item}</li>
            ))
          ) : (
            <li>No syllabus details available.</li>
          )}
        </ul>
      </section>

      {/* ✅ Pricing + Consent */}
      <section className="pricing-section">
        <h2>💰 Price: ₹{course.price}</h2>

        <div className="terms-box">
          <input
            type="checkbox"
            id="agree"
            checked={agreed}
            onChange={() => setAgreed(!agreed)}
          />
          <label htmlFor="agree">
            I agree to the
            <a href="/terms" target="_blank"> Terms & Conditions</a>,
            <a href="/privacy" target="_blank"> Privacy Policy</a> and
            <a href="/refund" target="_blank"> Refund Policy</a>
          </label>
        </div>

        <button
          onClick={loadRazorpay}
          className="pay-btn"
          disabled={!agreed || loading}
        >
          {loading ? "Processing..." : "Pay Now"}
        </button>
      </section>

      {/* ✅ Footer */}
      <footer>
        <p>© {new Date().getFullYear()} Coach CKC. All Rights Reserved.</p>
      </footer>
    </div>
  );
};

export default SyllabusDetail;
