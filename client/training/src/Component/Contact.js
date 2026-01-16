import React, { useState, useEffect } from "react";
import axios from "axios";
import "../Css/Contact.css";

function ContactUs() {
    const [formData, setFormData] = useState({
        name: "",
        phone: "",
        email: "",
        message: "",
    });

    const [status, setStatus] = useState("");
    const [animate, setAnimate] = useState(false);

    useEffect(() => {
        setAnimate(true);
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.id.replace("contact_", "")]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("Sending...");

        try {
            const response = await axios.post(
                "https://coachckc.com/api/contact",
                formData
            );

            if (response.data.success) {
                setStatus("✅ Message sent successfully!");
                setFormData({ name: "", phone: "", email: "", message: "" });
            } else {
                setStatus("❌ Failed to send message.");
            }
        } catch (error) {
            console.error(error);
            setStatus("❌ Something went wrong.");
        }
    };

    return (
        <div className={`contact_us_container fade-in ${animate ? "show" : ""}`}>
            <div className="home_cnt_container contact-item slide-up">
                <h1 className="cntus_heading">Contact with us</h1>
                <p className="para">
                    We would love to respond to your queries and help you succeed.
                    <br />
                    Feel free to get in touch with us.
                </p>

                <div className="contact-box">
                    <div className="contact-left">
                        <h2>Send your request</h2>

                        <form onSubmit={handleSubmit}>
                            <div className="input-row">
                                <div className="input-group">
                                    <label className="cnt-label">Name</label>
                                    <input
                                        type="text"
                                        id="contact_name"
                                        placeholder="Enter your name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="cnt-input"
                                        required
                                    />
                                </div>

                                <div className="input-group">
                                    <label className="cnt-label">Phone</label>
                                    <input
                                        type="text"
                                        id="contact_phone"
                                        placeholder="+91 8916327463"
                                        value={formData.phone}
                                        onChange={handleChange}
                                        className="cnt-input"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="input-row">
                                <div className="input-group">
                                    <label className="cnt-label">Email</label>
                                    <input
                                        type="email"
                                        id="contact_email"
                                        placeholder="your email e.g: rosyk@gmail.com"
                                        value={formData.email}
                                        onChange={handleChange}
                                        className="cnt-input"
                                        required
                                    />
                                </div>
                            </div>

                            <div className="input-group">
                                <label className="cnt-label">Message</label>
                                <textarea
                                    id="contact_message"
                                    rows="5"
                                    placeholder="Your message"
                                    value={formData.message}
                                    onChange={handleChange}
                                    className="cnt-input"
                                    required
                                />
                            </div>

                            <button type="submit" id="contact_submit">
                                Send
                            </button>
                        </form>

                        <p className="status">{status}</p>
                    </div>

                    <div className="contact-right slide-in-right">
                        <h2>Reach Us</h2>
                        <table>
                            <tbody>
                                <tr>
                                    <td>Email :</td>
                                    <td>contact@coachckc.com</td>
                                </tr>
                                <tr>
                                    <td>Phone :</td>
                                    <td>+91 9162352333</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
    
        </div>
    );
}

export default ContactUs;
