import { Link } from "react-router-dom";
import { ArrowRight, MapPin, ShieldCheck, Wifi } from "lucide-react";
import "./Home.css";

function Home() {
    return (
        <div className="home-page">

            {/* Navigation */}
            <nav className="navbar">
                <Link to="/" className="logo">
                    <span className="logo-icon">H</span>
                    HostelHub
                </Link>

                <div className="nav-links">
                    <a href="#hostels">Explore hostels</a>
                    <a href="#about">About us</a>
                </div>

                <div className="nav-actions">
                    <Link to="/login" className="login-link">Log in</Link>
                    <Link to="/register" className="nav-button">
                        Get started <ArrowRight size={16} />
                    </Link>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="hero">
                <div className="hero-content">
                    <span className="eyebrow">YOUR NEXT CHAPTER STARTS HERE</span>

                    <h1>
                        Find your space.
                        <br />
                        Find your <em>rhythm.</em>
                    </h1>

                    <p>
                        Your university life deserves a place that feels like home.
                        Discover comfortable, convenient and affordable student
                        accommodation.
                    </p>

                    <div className="hero-actions">
                        <Link to="/register" className="primary-button">
                            Find your hostel <ArrowRight size={18} />
                        </Link>

                        <a href="#hostels" className="secondary-button">
                            Explore spaces
                        </a>
                    </div>

                    <div className="hero-note">
                        <ShieldCheck size={18} />
                        <span>Simple booking. Secure reservations.</span>
                    </div>
                </div>

                <div className="hero-image">
                    <img
                        src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200"
                        alt="Modern comfortable student accommodation"
                    />

                    <div className="image-label">
                        <span>YOUR SPACE, YOUR WAY</span>
                        <strong>Make yourself at home.</strong>
                    </div>
                </div>
            </section>

            {/* Statistics */}
            <section className="stats-section">
                <div>
                    <h2>05</h2>
                    <p>Hostels available</p>
                </div>

                <div>
                    <h2>125</h2>
                    <p>Individual bed spaces</p>
                </div>

                <div>
                    <h2>100%</h2>
                    <p>Online booking</p>
                </div>

                <div>
                    <h2>Easy</h2>
                    <p>Reservation process</p>
                </div>
            </section>

            {/* Hostels Section */}
            <section className="hostels-section" id="hostels">
                <div className="section-heading">
                    <div>
                        <span className="eyebrow">EXPLORE YOUR OPTIONS</span>
                        <h2>Spaces worth <em>coming home to.</em></h2>
                    </div>

                    <p>
                        Discover accommodation designed to make your
                        university experience a little more comfortable.
                    </p>
                </div>

                <div className="hostel-preview">
                    <div className="hostel-card">
                        <img
                            src="https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800"
                            alt="Comfortable hostel room"
                        />

                        <div className="hostel-card-content">
                            <span className="hostel-location">
                                <MapPin size={14} /> North Campus
                            </span>

                            <h3>The Ivy Residence</h3>
                            <div className="hostel-card-bottom">
                                <p>From <strong>KES 5,000</strong></p>
                                <Link to="/register"><ArrowRight size={20} /></Link>
                            </div>
                        </div>
                    </div>

                    <div className="hostel-card">
                        <img
                            src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=800"
                            alt="Modern accommodation room"
                        />

                        <div className="hostel-card-content">
                            <span className="hostel-location">
                                <MapPin size={14} /> East Campus
                            </span>

                            <h3>Maple Heights</h3>
                            <div className="hostel-card-bottom">
                                <p>From <strong>KES 4,500</strong></p>
                                <Link to="/register"><ArrowRight size={20} /></Link>
                            </div>
                        </div>
                    </div>

                    <div className="hostel-card">
                        <img
                            src="https://images.unsplash.com/photo-1611892440504-47a3b4e4a6c4?w=800"
                            alt="Elegant hostel bedroom"
                        />

                        <div className="hostel-card-content">
                            <span className="hostel-location">
                                <MapPin size={14} /> West Campus
                            </span>

                            <h3>The Residence</h3>
                            <div className="hostel-card-bottom">
                                <p>From <strong>KES 6,000</strong></p>
                                <Link to="/register"><ArrowRight size={20} /></Link>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="hostels-note">
                    <Wifi size={18} />
                    <span>More spaces waiting to be discovered.</span>
                </div>
            </section>

            {/* About Section */}
            <section className="about-section" id="about">
                <span className="eyebrow">A BETTER WAY TO BOOK</span>
                <h2>Less searching.<br /><em>More settling in.</em></h2>
                <p>
                    HostelHub makes finding and reserving your next student
                    accommodation straightforward. Browse available spaces,
                    choose your bed and complete your reservation online.
                </p>

                <Link to="/register" className="primary-button">
                    Get started <ArrowRight size={18} />
                </Link>
            </section>

            {/* Footer */}
            <footer className="footer">
                <Link to="/" className="logo">
                    <span className="logo-icon">H</span>
                    HostelHub
                </Link>

                <p>Find your space. Find your rhythm.</p>
                <span>© 2026 HostelHub. All rights reserved.</span>
            </footer>

        </div>
    );
}

export default Home;