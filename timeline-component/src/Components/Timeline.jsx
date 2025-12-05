import React, { useState } from "react";
import "./timeline.css";

const Timeline = () => {
    const events = [
        {
            id: 1,
            date: "2025-01-05",
            title: "Project Kickoff",
            description: "Initial project meeting with team and stakeholders.",
        },
        {
            id: 2,
            date: "2025-02-10",
            title: "Design Review",
            description: "Completed wireframes and reviewed UI/UX.",
        },
        {
            id: 3,
            date: "2025-03-20",
            title: "Development Started",
            description: "Frontend & backend development started.",
        },
    ];

    const [openId, setOpenId] = useState(null);

    const toggleEvent = (id) => {
        setOpenId(openId === id ? null : id);
    };

    return (
        <div className="timeline-container">
            <h2 className="heading">Project Timeline</h2>

            <div className="timeline">
                {events.map((ev) => (
                    <div key={ev.id} className="timeline-item">
                        <div className="marker"></div>

                        <div className="content">
                            <div className="title-row">
                                <h3>{ev.title}</h3>
                                <button
                                    className="btn"
                                    onClick={() => toggleEvent(ev.id)}
                                >
                                    {openId === ev.id ? "Hide" : "Details"}
                                </button>
                            </div>

                            <p className="date">{ev.date}</p>

                            {openId === ev.id && (
                                <p className="description">{ev.description}</p>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Timeline;
