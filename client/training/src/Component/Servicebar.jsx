import React, { useEffect, useState } from "react";
import axios from "axios";
import "../Css/Servicebar.css";

export default function ServicesBar() {
    const [services, setServices] = useState([]);

    useEffect(() => {
        const fetchServices = async () => {
            try {
                const res = await axios.get("https://coachckc.com/api/servicebar");
                console.log("services:",res.data)
                setServices(res.data);
            } catch (err) {
                console.error("Error fetching services:", err);
            }
        };
        fetchServices();
    }, []);

    return (
        <div className="services-bar">
            <div className="service-label">Our Services</div>

            <div className="service-bar-marquee-container">
                <div className="service-bar-marquee-content">
                    {services.map((service, i) => (
                        <span key={i}>{service.name}</span>
                    ))}
                    {services.map((service, i) => (
                        <span key={`dup-${i}`}>{service.name}</span>
                    ))}
                </div>
            </div>
        </div>
    );
}
