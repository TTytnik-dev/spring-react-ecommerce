import React from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/Blog.css';

const blogPosts = [
    {
        id: 1,
        type: 'article',
        title: "Complete Pepper Spray Guide 2026",
        date: "Jan 21, 2026",
        description: "Everything you need to know about choosing and using pepper sprays in the EU. Download our full manual.",
        image: "/assets/blog/pepper-guide.jpg",
        fileToDownload: "CZ_Law_Guide_2026"
    },
    {
        id: 2,
        type: 'video_local',
        title: "Baton Unboxing & Training",
        date: "Jan 19, 2026",
        description: "Exclusive unboxing of the SafeGuard Baton and basic drills for home practice.",
        videoPath: "/assets/videos/SafeGuard_Store_Baton_Unboxing_Video.mp4",
        thumbnail: "https://images.unsplash.com/photo-1555854817-2b2260127ebb?auto=format&fit=crop&q=80&w=800"
    },
    {
        id: 3,
        type: 'video_youtube',
        title: "4 Types of Different Pepper Spray for Self-Defense",
        date: "Jan 18, 2026",
        description: "Overview of four common pepper spray types and how to choose one for self-defense.",
        videoUrl: "https://www.youtube.com/embed/uJCBNdgbhpo"
    },
    {
        id: 4,
        type: 'link',
        title: "Safety Best Practices Document",
        date: "Jan 10, 2026",
        description: "Official safety protocol for urban environments. Recommended for students and late-shift workers.",
        image: "/assets/blog/safety-doc.jpg",
        fileToDownload: "Safety_Best_Practices"
    }
];

function Blog() {
    const navigate = useNavigate();

    const handleDownload = async (fileName) => {
        try {
            const response = await fetch(`http://localhost:8080/api/files/download/${fileName}`);
            if (!response.ok) throw new Error("File not found on server");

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
            console.error("Download error:", error);
            alert("Error: Ensure backend is running and files are correctly placed.");
        }
    };

    return (
        <div className="blog-page">
            <div className="blog-container">
                <header className="blog-header">
                    <h1 className="blog-main-title">Safety Journal</h1>
                    <p className="blog-subtitle">Real guides, personal training, and expert reviews.</p>
                </header>

                <div className="blog-grid">
                    {blogPosts.map((post) => (
                        <div key={post.id} className="blog-card">
                            <div className="blog-media">
                                {post.type === 'video_youtube' && (
                                    <iframe
                                        src={post.videoUrl}
                                        title={post.title}
                                        frameBorder="0"
                                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                        allowFullScreen
                                    ></iframe>
                                )}
                                {post.type === 'video_local' && (
                                    <video controls poster={post.thumbnail}>
                                        <source src={post.videoPath} type="video/mp4" />
                                        Your browser does not support the video tag.
                                    </video>
                                )}
                                {(post.type === 'article' || post.type === 'link') && (
                                    <img src={post.image} alt={post.title} />
                                )}
                                <span className={`blog-type-tag ${post.type.split('_')[0]}`}>
                                    {post.type.split('_')[0]}
                                </span>
                            </div>

                            <div className="blog-info">
                                <span className="blog-post-date">{post.date}</span>
                                <h3 className="blog-post-title">{post.title}</h3>
                                <p className="blog-post-desc">{post.description}</p>

                                <div className="blog-actions">
                                    {post.fileToDownload ? (
                                        <button
                                            className="blog-btn download-btn"
                                            onClick={() => handleDownload(post.fileToDownload)}
                                        >
                                            Download Guide (PDF/DOCX)
                                        </button>
                                    ) : (
                                        <button className="blog-btn link-btn" onClick={() => navigate('/contacts')}>
                                            Ask for Details
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default Blog;