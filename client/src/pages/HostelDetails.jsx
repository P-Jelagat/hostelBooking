import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, MapPin, BedDouble } from "lucide-react";
import API from "../services/api";
import "./HostelDetails.css";

function HostelDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [hostel, setHostel] = useState(null);
    const [selectedBed, setSelectedBed] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchHostel = async () => {
            try {
                const response = await API.get(`/hostels/${id}`);
                setHostel(response.data);
            } catch (err) {
                setError("Unable to load hostel details.");
            } finally {
                setLoading(false);
            }
        };

        fetchHostel();
    }, [id]);

    const handleBedSelection = (room, bed) => {
        if (bed.status !== "available") return;

        setSelectedBed({
            roomId: room._id,
            bedId: bed._id,
            roomNumber: room.roomNumber,
            bedNumber: bed.bedNumber
        });
    };

    if (loading) return <div className="details-message">Loading hostel...</div>;

    if (error || !hostel) {
        return <div className="details-message">{error || "Hostel not found."}</div>;
    }

    return (
        <div className="hostel-details-page">

            <header className="details-header">
                <Link to="/dashboard" className="details-logo">
                    <span className="logo-icon">H</span>
                    HostelHub
                </Link>

                <Link to="/dashboard" className="back-link">
                    <ArrowLeft size={16} /> Back to hostels
                </Link>
            </header>

            <main className="details-container">

                <div className="details-image">
                    <img
                        src={hostel.image || "https://images.unsplash.com/photo-1555854877-bab0e564b8d5?w=1200"}
                        alt={hostel.name}
                    />
                </div>

                <section className="hostel-information">
                    <span className="eyebrow">HOSTEL INFORMATION</span>

                    <h1>{hostel.name}</h1>

                    <p className="details-location">
                        <MapPin size={17} /> {hostel.location}
                    </p>

                    <p className="details-description">
                        {hostel.description}
                    </p>

                    <div className="details-price">
                        <strong>KES {hostel.price?.toLocaleString()}</strong>
                        <span> / semester</span>
                    </div>

                    {hostel.amenities?.length > 0 && (
                        <div className="amenities">
                            <h3>Available amenities</h3>

                            <div className="amenity-list">
                                {hostel.amenities.map((amenity, index) => (
                                    <span key={index}>{amenity}</span>
                                ))}
                            </div>
                        </div>
                    )}
                </section>

                <section className="bed-selection-section">

                    <div className="bed-section-heading">
                        <div>
                            <span className="eyebrow">CHOOSE YOUR SPACE</span>
                            <h2>Select a bed</h2>
                            <p>Choose an available bed in your preferred room.</p>
                        </div>

                        <div className="bed-legend">
                            <span><i className="available-dot"></i> Available</span>
                            <span><i className="occupied-dot"></i> Occupied</span>
                            <span><i className="selected-dot"></i> Selected</span>
                        </div>
                    </div>

                    {hostel.rooms?.map((room) => (
                        <div className="room-card" key={room._id}>

                            <div className="room-heading">
                                <h3>{room.roomNumber}</h3>
                                <span>{room.beds.length} bed spaces</span>
                            </div>

                            <div className="beds-grid">
                                {room.beds.map((bed) => {
                                    const isSelected = selectedBed?.bedId === bed._id;

                                    return (
                                        <button
                                            key={bed._id}
                                            className={`bed-option ${
                                                bed.status === "occupied"
                                                    ? "occupied"
                                                    : isSelected
                                                    ? "selected"
                                                    : "available"
                                            }`}
                                            disabled={bed.status !== "available"}
                                            onClick={() => handleBedSelection(room, bed)}
                                        >
                                            <BedDouble size={20} />
                                            <span>{bed.bedNumber}</span>
                                            <small>
                                                {isSelected
                                                    ? "Selected"
                                                    : bed.status === "occupied"
                                                    ? "Occupied"
                                                    : "Available"}
                                            </small>
                                        </button>
                                    );
                                })}
                            </div>

                        </div>
                    ))}

                    {selectedBed && (
                        <div className="selection-summary">
                            <div>
                                <span>Your selection</span>
                                <strong>
                                    Room {selectedBed.roomNumber} — {selectedBed.bedNumber}
                                </strong>
                            </div>

                            <button
                                onClick={() => navigate("/booking", {
                                    state: {
                                        hostel,
                                        selectedBed
                                    }
                                })}
                            >
                                Continue <ArrowRight size={17} />
                            </button>
                        </div>
                    )}

                </section>

            </main>
        </div>
    );
}

export default HostelDetails;