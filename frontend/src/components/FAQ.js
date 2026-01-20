import React, { useState } from "react";
import '../styles/FAQ.css';
import { useNavigate } from "react-router-dom";

const faqData = [
    {
        category: "Legal & Safety",
        items: [
            {
                question: "Is it legal to carry self-defense products?",
                answer: "Legalities vary significantly by country and state. Generally, items like personal alarms are legal everywhere, while pepper sprays and stun guns may have restrictions. We strongly recommend checking our 'Law Info' page and local regulations before purchasing."
            },
            {
                question: "Can I take pepper spray on an airplane?",
                answer: "No. Pepper spray, stun guns, and tactical pens are strictly prohibited in carry-on luggage. Some airlines allow pepper spray in checked baggage if it's equipped with a safety mechanism to prevent accidental discharge, but always check TSA and airline rules first."
            },
            {
                question: "Do stun guns cause permanent damage?",
                answer: "Stun guns are designed as non-lethal deterrents. They deliver high voltage but low amperage, causing temporary muscle spasms and pain to incapacitate an attacker without causing long-term injury or death."
            }
        ]
    },
    {
        category: "Product Usage",
        items: [
            {
                question: "How old do I need to be to purchase?",
                answer: "You must be at least 18 years old to purchase any self-defense weapon (pepper spray, stun guns, batons). Age verification may be required during checkout."
            },
            {
                question: "Does pepper spray expire?",
                answer: "Yes, most pepper sprays have a shelf life of 2-4 years. Over time, the pressure in the canister can decrease, and the chemical potency may weaken. Check the expiration date printed on the bottom of your unit."
            },
            {
                question: "What is the effective range of pepper spray?",
                answer: "Standard canisters range from 3 to 5 meters. Pepper gels offer a more focused stream that is less affected by wind and has a slightly longer range (up to 6 meters)."
            }
        ]
    },
    {
        category: "Shipping & Warranty",
        items: [
            {
                question: "Do you ship internationally?",
                answer: "Due to complex weapons laws, we only ship to countries where our products are legal. Please see our Shipping page for a full list of restricted zones."
            },
            {
                question: "What is your return policy?",
                answer: "We offer a 30-day return policy for unused items in original packaging. For safety reasons, pepper sprays cannot be returned if the safety seal is broken."
            }
        ]
    }
];

function FAQ() {
    const navigate = useNavigate();
    const [activeId, setActiveId] = useState(null);

    const toggleAccordion = (id) => {
        setActiveId(activeId === id ? null : id);
    };

    return (
        <div className="faq-page">
            <div className="faq-wrapper">
                {/* Левая часть: Категории и Декор */}
                <div className="faq-sidebar">
                    <h1 className="faq-hero-title">Help Center</h1>
                    <p className="faq-hero-subtitle">
                        Find answers to common questions about safety, legality, and our products.
                    </p>
                    <div className="faq-categories-nav">
                        {faqData.map((section, idx) => (
                            <div key={idx} className="category-nav-item">
                                <span className="category-dot"></span>
                                {section.category}
                            </div>
                        ))}
                    </div>
                    <div className="faq-support-box">
                        <h4>Need more help?</h4>
                        <p>Our safety experts are available 24/7.</p>
                        <button
                            className="faq-contact-btn"
                            onClick={() => navigate('/contacts')}
                        >
                            Contact Support
                        </button>
                    </div>
                </div>

                {/* Правая часть: Аккордеон */}
                <div className="faq-content">
                    {faqData.map((section, sIdx) => (
                        <div key={sIdx} className="faq-section">
                            <h2 className="section-category-title">{section.category}</h2>
                            {section.items.map((item, iIdx) => {
                                const id = `${sIdx}-${iIdx}`;
                                return (
                                    <div
                                        key={id}
                                        className={`faq-item ${activeId === id ? "active" : ""}`}
                                        onClick={() => toggleAccordion(id)}
                                    >
                                        <div className="faq-question">
                                            <span>{item.question}</span>
                                            <span className="faq-icon">{activeId === id ? "−" : "+"}</span>
                                        </div>
                                        <div className="faq-answer">
                                            <div className="answer-inner">
                                                <p>{item.answer}</p>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default FAQ;