import React, { useEffect, useState } from "react";
import axios from "axios";
import "../Css/TrainingBar.css";

export default function TrainingBar() {
    const [trainings, setTrainings] = useState([]);

    useEffect(() => {
        const fetchTrainings = async () => {
            try {
                const res = await axios.get("https://coachckc.com/api/trainingprogram");
                setTrainings(res.data);
            } catch (err) {
                console.error("Error fetching trainings:", err);
            }
        };
        fetchTrainings();
    }, []);

    return (
        <div className="training-bar">
            <div className="training-label">Training Programs</div>

            <div className="train-bar-marquee-container">
                <div className="train-bar-marquee-content">
                    {trainings.map((t, i) => (
                        <span key={i}>{t.name}</span>
                    ))}
                    {trainings.map((t, i) => (
                        <span key={`dup-${i}`}>{t.name}</span>
                    ))}
                </div>
            </div>
        </div>
    );
}
