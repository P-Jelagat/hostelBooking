import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { 
    ArrowRight, 
    BedDouble, 
    MapPin, 
    LogOut,
    Building2
} from "lucide-react";

import API from "../services/api";
import "./Dashboard.css";

function Dashboard() {
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem("user") || "{}");

    const [hostels, setHostels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchHostels = async () => {
            try {
                const response = await API.get("/hostels");
                setHostels(response.data);
            } catch (err) {
                setError("Unable to load hostels. Please try again.");
            } finally {
                setLoading(false);
            }
        };

        fetchHostels();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
    };

    return (
        <div className="dashboard">

            {/* SIDEBAR */}
            <aside className="dashboard-sidebar">

                <Link to="/" className="logo">
                    <span className="logo-icon">H</span>
                    HostelHub
                </Link>

                <div className="sidebar-menu">
                    <p className="sidebar-label">MENU</p>

                    <a href="#overview" className="sidebar-link active">
                        <Building2 size={18} />
                        Overview
                    </a>

                    <a href="#hostels" className="sidebar-link">
                        <BedDouble size={18} />
                        Explore hostels
                    </a>
                </div>

                <button className="logout-button" onClick={handleLogout}>
                    <LogOut size={18} />
                    Log out
                </button>

            </aside>

            {/* MAIN CONTENT */}
            <main className="dashboard-main">

                <header className="dashboard-header">
                    <div>
                        <span className="eyebrow">STUDENT PORTAL</span>
                        <h2>Welcome back, {user.name?.split(" ")[0] || "Student"}!</h2>
                    </div>

                    <div className="user-avatar">
                        {user.name?.charAt(0).toUpperCase() || "S"}
                    </div>
                </header>

                {/* INTRO */}
                <section className="dashboard-welcome" id="overview">
                    <div>
                        <span className="eyebrow">YOUR NEXT CHAPTER</span>
                        <h1>Find a place to call <em>home.</em></h1>
                        <p>
                            Explore our available hostels and find a space
                            that suits your university lifestyle.
                        </p>

                        <a href="#hostels" className="dashboard-primary-button">
                            Explore hostels <ArrowRight size={18} />
                        </a>
                    </div>
                </section>

                {/* STATISTICS */}
                <section className="dashboard-stats">

                    <div className="dashboard-stat">
                        <Building2 size={22} />
                        <div>
                            <h3>{hostels.length}</h3>
                            <p>Available hostels</p>
                        </div>
                    </div>

                    <div className="dashboard-stat">
                        <BedDouble size={22} />
                        <div>
                            <h3>
                                {hostels.reduce(
                                    (total, hostel) => total + (hostel.availableBeds || 0),
                                    0
                                )}
                            </h3>
                            <p>Available bed spaces</p>
                        </div>
                    </div>

                </section>

                {/* HOSTELS */}
                <section className="dashboard-hostels" id="hostels">

                    <div className="dashboard-section-heading">
                        <div>
                            <span className="eyebrow">FIND YOUR SPACE</span>
                            <h2>Explore hostels</h2>
                        </div>
                        <p>Choose from our accommodation options.</p>
                    </div>

                    {loading && <p>Loading hostels...</p>}

                    {error && <p className="dashboard-error">{error}</p>}

                    {!loading && !error && hostels.length === 0 && (
                        <p>No hostels are currently available.</p>
                    )}

                    <div className="dashboard-hostel-grid">

                        {hostels.map((hostel) => (
                            <div className="dashboard-hostel-card" key={hostel._id}>

                                <img
                                    src={
                                        hostel.image ||
                                        "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=800"
                                    }
                                    alt={hostel.name}
                                />

                                <div className="dashboard-hostel-info">

                                    <span className="hostel-location">
                                        <MapPin size={14} />
                                        {hostel.location}
                                    </span>

                                    <h3>{hostel.name}</h3>

                                    <p className="dashboard-hostel-description">
                                        {hostel.description}
                                    </p>

                                    <div className="availability">
                                        <span>
                                            {hostel.availableBeds} beds available
                                        </span>
                                    </div>

                                    <div className="dashboard-hostel-bottom">
                                        <p>
                                            <strong>
                                                KES {hostel.price?.toLocaleString()}
                                            </strong>
                                            <span> / semester</span>
                                        </p>

                                        <button
                                            onClick={() => navigate(`/hostels/${hostel._id}`)}
                                        >
                                            View hostel <ArrowRight size={16} />
                                        </button>
                                    </div>

                                </div>
                            </div>
                        ))}

                    </div>

                </section>

            </main>

        </div>
    );
}

export default Dashboard;