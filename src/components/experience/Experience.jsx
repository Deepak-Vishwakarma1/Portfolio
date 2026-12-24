import React from "react";
import "./experience.css";
import GraphicsWork from "./GraphicsWork";

const ExperienceTimeline = () => {
    return (
        <section id="experience">
            <section className="timeline-section">
                <h2 className="timeline-title">Professional Experience</h2>

                <div className="timeline">
                    <div className="timeline-item">
                        <div className="timeline-dot"></div>

                        <div className="timeline-content">
                            <h3>Spark and Bloom IT Solution</h3>
                            <span className="timeline-location">Varanasi, India</span>
                            <p className="timeline-role">Frontend Developer</p>
                            <p className="timeline-date">Mar 2023 – Jan 2024</p>

                            <ul>
                                <li>Developed and maintained user-friendly features using HTML5, CSS3, JavaScript, React.js, and Bootstrap.</li>
                                <li>Worked closely with UI/UX designers and backend developers to turn business needs into high-quality features.</li>
                                <li>Built responsive web pages that work well on mobile, tablet, and desktop screens, and fixed bugs to improve user experience.</li>
                            </ul>

                            <a href="/letters/spark-bloom-letter.pdf" className="letter-btn">
                                Experience Letter
                            </a>
                        </div>
                    </div>
                    <div className="timeline-item">
                        <div className="timeline-dot"></div>

                        <div className="timeline-content">
                            <h3>Event Studio</h3>
                            <span className="timeline-location">Varanasi, India (Remote)</span>
                            <p className="timeline-role">Graphic Designer</p>
                            <p className="timeline-date">Jan 2024 – Jul 2024</p>

                            <ul>
                                <li>Designed professional PowerPoint presentations, pamphlets, and logos for various events.</li>
                                <li>Managed and organised data using Excel, including maintaining event records and budgeting sheets.</li>
                                <li>Created wedding designs with high-quality layouts, typography, and print-ready material within deadlines.</li>
                            </ul>

                            <GraphicsWork />
                        </div>
                    </div>

                </div>
            </section>
        </section>
    );
};

export default ExperienceTimeline;
