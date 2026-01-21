import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/LawInfo.css";

const fullLawData = [
    {
        category: "1. Aerosols & Pepper Sprays",
        details: "Czech Republic: 100% legal for self-defense (18+). No volume limits for civilians. EU: Legal in most countries, but in Germany must be marked as 'Tierabwehrspray' (animal repellent)."
    },
    {
        category: "2. Stun Guns & Electric Devices",
        details: "Czech Republic: Legal to carry and use for defense without a permit. EU: Strictly prohibited in UK, Belgium, and Denmark. In many other countries, only contact stun guns are allowed (no Tasers)."
    },
    {
        category: "3. Impact & Tactical Pens",
        details: "Czech Republic: Tactical pens and short rods are legal as they are considered 'defense accessories'. Travel: Generally allowed in EU airports as writing instruments, unlike knives."
    },
    {
        category: "4. Tactical Lights & Strobe",
        details: "EU-wide: 100% legal. High-lumen strobe lights are effective non-violent deterrents that don't fall under weapon restrictions anywhere in Europe."
    },
    {
        category: "5. Acoustic & SOS Alarms",
        details: "Legal: No restrictions. These are the most recommended devices for minors and elderly across the EU. SOS devices with GPS are highly encouraged for hiking and urban safety."
    },
    {
        category: "6. Telescopic Batons",
        details: "Czech Republic: Legal for open and concealed carry. EU: Prohibited in many countries (e.g., Germany, Poland) for carry in public. Check local laws before crossing borders."
    }
];

function LawInfo() {
    const navigate = useNavigate();
    const [activeId, setActiveId] = useState(null);

    const handleDownload = async (fileName) => {
        try {
            const response = await fetch(`http://localhost:8080/api/files/download/${fileName}`);

            if (!response.ok) throw new Error("File not found");

            const blob = await response.blob();
            const url = window.URL.createObjectURL(blob);

            const link = document.createElement("a");
            link.href = url;

            const extension = fileName === "Safety_Best_Practices" ? ".docx" : ".pdf";
            link.setAttribute("download", fileName + extension);

            document.body.appendChild(link);
            link.click();

            document.body.removeChild(link);
            window.URL.revokeObjectURL(url);
        } catch (error) {
            console.error("Download failed:", error);
            alert("Error downloading file. Make sure the backend is running.");
        }
    };

    return (
        <div className="law-page">
            <div className="law-wrapper">
                <div className="law-sidebar">
                    <h1 className="law-hero-title">Legal Hub</h1>
                    <p className="law-hero-subtitle">
                        Comprehensive guide on self-defense regulations in Czech Republic and the European Union.
                    </p>
                    <div className="law-excluded-box">
                        <h4 className="excluded-title">❌ Not Sold Here</h4>
                        <p className="excluded-desc">We strictly exclude items intended for offense:</p>
                        <ul className="excluded-list">
                            <li>Combat Knives & Daggers</li>
                            <li>Brass Knuckles</li>
                            <li>Machetes</li>
                        </ul>
                    </div>
                    <button className="law-consult-btn" onClick={() => navigate('/contacts')}>
                        Legal Consultation
                    </button>
                </div>

                <div className="law-content">
                    <div className="law-grid-container">
                        <div className="law-main-card">
                            <h3 className="card-label">Detailed Guidelines</h3>
                            <div className="law-accordion">
                                {fullLawData.map((item, idx) => (
                                    <div key={idx} className={`law-item ${activeId === idx ? 'active' : ''}`} onClick={() => setActiveId(activeId === idx ? null : idx)}>
                                        <div className="law-item-header">
                                            <span>{item.category}</span>
                                            <span className="law-toggle">{activeId === idx ? '−' : '+'}</span>
                                        </div>
                                        <div className={`law-item-body ${activeId === idx ? 'show' : ''}`}>
                                            <p>{item.details}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="law-resource-card">
                            <h3 className="card-label">Resources</h3>
                            <div className="resource-list">
                                <button className="res-btn" onClick={() => handleDownload("CZ_Law_Guide_2026")}>
                                    📄 CZ Law Guide 2026
                                </button>
                                <button className="res-btn" onClick={() => handleDownload("EU_Travel_Manual")}>
                                    📄 EU Travel Manual
                                </button>
                                <button className="res-btn" onClick={() => handleDownload("Safety_Best_Practices")}>
                                    📄 Safety Best Practices
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="law-banner-cz">
                        <span className="banner-flag">🇨🇿</span>
                        <div className="banner-text">
                            <strong>Czech Republic Focus:</strong> One of the most liberal jurisdictions. All items sold in our shop are legal for carry by persons over 18 for defense.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LawInfo;