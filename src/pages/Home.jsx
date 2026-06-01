import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

function Home() {
    const navigate = useNavigate();
    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        setLoaded(true);
    }, []);

    return (
        <div className={`home-lvl2 ${loaded ? "loaded" : ""}`}>

            {/* NAVBAR */}
            <motion.header
                className="nav-lvl2"
                initial={{ y: -30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.6 }}
            >
                <div className="logo">📘 EduPortal</div>

                <div className="nav-actions">
                    <button onClick={() => navigate("/login")}>Login</button>
                    <button className="primary" onClick={() => navigate("/signup")}>
                        Get Started
                    </button>
                </div>
            </motion.header>

            {/* HERO */}
            <section className="hero-lvl2">

                <motion.div
                    className="hero-left"
                    initial={{ opacity: 0, x: -60 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <span className="pill">✨ Modern LMS Platform</span>

                    <h1>
                        Learn Smarter, <br />
                        Manage Courses <br />
                        Like a <span>Pro</span>
                    </h1>

                    <p>
                        EduPortal is a modern learning management system built for
                        students, teachers, and institutions.
                    </p>

                    <div className="hero-buttons">
                        <button className="primary" onClick={() => navigate("/signup")}>
                            Start Free
                        </button>
                        <button onClick={() => navigate("/login")}>
                            Login
                        </button>
                    </div>

                    <div className="mini-stats">
                        <div><h3>10K+</h3><p>Users</p></div>
                        <div><h3>500+</h3><p>Courses</p></div>
                        <div><h3>99%</h3><p>Uptime</p></div>
                    </div>
                </motion.div>

                <motion.div
                    className="hero-right"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.8 }}
                >
                    <div className="dashboard-card">
                        <h4>📊 Live Dashboard</h4>

                        <div className="bars">
                            <div></div><div></div><div></div><div></div><div></div>
                        </div>

                        <div className="status">
                            <span className="dot"></span>
                            Live Analytics Running
                        </div>
                    </div>
                </motion.div>

            </section>

            {/* FEATURES (SCROLL REVEAL) */}
            <motion.section
                className="features-lvl2"
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7 }}
            >
                <h2>Everything you need to run learning at scale</h2>

                <div className="grid">
                    {[
                        ["⚡", "Fast Performance", "Instant loading UI"],
                        ["🎓", "Course Control", "Manage courses easily"],
                        ["📊", "Smart Analytics", "Real-time tracking"],
                        ["🔐", "Secure Access", "Role-based system"],
                    ].map((f, i) => (
                        <motion.div
                            key={i}
                            className="card"
                            whileHover={{ y: -8, scale: 1.02 }}
                            transition={{ type: "spring", stiffness: 200 }}
                        >
                            <div style={{ fontSize: "22px" }}>{f[0]}</div>
                            <h3>{f[1]}</h3>
                            <p>{f[2]}</p>
                        </motion.div>
                    ))}
                </div>
            </motion.section>

            {/* CTA */}
            <motion.section
                className="cta-lvl2"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <h2>Ready to transform learning?</h2>
                <p>Join thousands of learners today.</p>

                <button onClick={() => navigate("/signup")}>
                    Create Free Account
                </button>
            </motion.section>

            <footer className="footer-lvl2">
                <p>© 2026 EduPortal</p>
            </footer>

        </div>
    );
}

export default Home;