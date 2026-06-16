import "./About.css";
import profileImage from "../../../assets/profile.jpg";

export function About() {
    return (
        <div className="About">
            <div className="about-header">
                <h2>🌤️ Israel Weather App</h2>
                <p className="subtitle">Real-time weather tracking for every city in Israel</p>
            </div>

            <div className="about-content">
                <p className="intro-text">
                    This application allows users to check current weather conditions for any city in Israel. 
                    It integrates government data for accurate city listings with global weather services.
                </p>

                <div className="features-grid">
                    <div className="feature-card">
                        <h4>🌍 City Search</h4>
                        <p>Instant access to all Israeli cities via GovAPI.</p>
                    </div>
                    <div className="feature-card">
                        <h4>⚡ Real-Time Data</h4>
                        <p>Live temperature and condition updates.</p>
                    </div>
                    <div className="feature-card">
                        <h4>📜 History</h4>
                        <p>Tracks your recent searches automatically.</p>
                    </div>
                </div>

                <h3>Tech Stack</h3>
                <ul className="tech-list">
                    <li>React & TypeScript (Vite)</li>
                    <li>REST API Integration (Axios)</li>
                    <li>CSS Modules & Responsive Design</li>
                </ul>

                <h3>About the Developer</h3>
                <div className="developer-container">
                    {/* Profile Image Section */}
                    <div className="profile-image">

                        <img src={profileImage} alt="Developer Profile" />
                    </div>

                    {/* Bio Section */}
                    <div className="developer-bio">
                        <p className="dev-name">[Soof Thaler]</p>
                        <p>
                            I am 22 years old and currently live in Bat Hefer.
                        </p>
                        <p>
                            I finished my service in Sayeret Golani a year ago, and I am currently studying Full Stack Web Development at John Bryce.
                        </p>
                    </div>
                </div>

            </div>
        </div>
    );
}