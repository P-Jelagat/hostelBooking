import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Smartphone, CheckCircle, ArrowLeft } from "lucide-react";
import API from "../services/api";
import "./Booking.css";

function Booking() {
    const { state } = useLocation();
    const navigate = useNavigate();

    const hostel = state?.hostel;
    const selectedBed = state?.selectedBed;

    const [phone, setPhone] = useState("");
    const [transaction, setTransaction] = useState(null);
    const [pin, setPin] = useState("");
    const [showPrompt, setShowPrompt] = useState(false);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [message, setMessage] = useState("");

    if (!hostel || !selectedBed) {
        return <p>No bed selected. Please return to the dashboard.</p>;
    }

    const amount = Number(hostel.price);

    const initiatePayment = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setMessage("");

            const response = await API.post("/transactions/initiate", {
                hostelId: hostel._id,
                roomId: selectedBed.roomId,
                bedId: selectedBed.bedId,
                phoneNumber: phone
            });

            setTransaction(response.data.transaction);
            setShowPrompt(true);

        } catch (error) {
            setMessage(error.response?.data?.message || "Payment request failed.");
        } finally {
            setLoading(false);
        }
    };

    const completePayment = async (e) => {
        e.preventDefault();

        if (pin.length !== 4) {
            setMessage("Enter a 4-digit demo PIN.");
            return;
        }

        try {
            setLoading(true);
            setMessage("");

            await API.post(
                `/transactions/${transaction._id}/simulate`,
                { outcome: "success" }
            );

            setSuccess(true);

        } catch (error) {
            setMessage(error.response?.data?.message || "Payment failed.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="booking-page">

            <button className="booking-back" onClick={() => navigate(-1)}>
                <ArrowLeft size={18} /> Back
            </button>

            <div className="booking-container">

                <div className="booking-heading">
                    <span className="booking-label">HOSTELHUB RESERVATION</span>
                    <h1>Secure your <em>space.</em></h1>
                    <p>Complete your reservation using M-Pesa.</p>
                </div>

                <div className="booking-card">

                    <div className="booking-summary">
                        <h2>Booking summary</h2>

                        <div className="booking-detail">
                            <span>Hostel</span>
                            <strong>{hostel.name}</strong>
                        </div>

                        <div className="booking-detail">
                            <span>Room</span>
                            <strong>{selectedBed.roomNumber}</strong>
                        </div>

                        <div className="booking-detail">
                            <span>Bed</span>
                            <strong>{selectedBed.bedNumber}</strong>
                        </div>

                        <div className="booking-total">
                            <span>Total payable</span>
                            <strong>KES {amount.toLocaleString()}</strong>
                        </div>
                    </div>

                    <div className="booking-payment">

                        {!showPrompt && !success && (
                            <>
                                <div className="payment-icon">
                                    <Smartphone size={26} />
                                </div>

                                <h2>Pay with M-Pesa</h2>

                                <p>Enter the phone number to receive your payment request.</p>

                                <form onSubmit={initiatePayment}>
                                    <label>Phone number</label>

                                    <input
                                        type="tel"
                                        placeholder="0712345678"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        required
                                    />

                                    <button className="payment-button" disabled={loading}>
                                        {loading ? "Sending request..." : "Send STK Push"}
                                    </button>
                                </form>
                            </>
                        )}

                        {showPrompt && !success && (
                            <div className="mpesa-prompt">

                                <div className="mpesa-logo">M-PESA</div>

                                <h2>Enter M-Pesa PIN</h2>

                                <p>
                                    Enter your PIN to complete payment to
                                    HOSTELHUB.
                                </p>

                                <h2>KES {amount.toLocaleString()}</h2>

                                <p>{phone}</p>

                                <form onSubmit={completePayment}>
                                    <input
                                        type="password"
                                        maxLength="4"
                                        inputMode="numeric"
                                        placeholder="••••"
                                        value={pin}
                                        onChange={(e) =>
                                            setPin(e.target.value.replace(/\D/g, ""))
                                        }
                                        required
                                    />

                                    <button className="payment-button" disabled={loading}>
                                        {loading ? "Processing payment..." : "PAY"}
                                    </button>
                                </form>

                                <small>DEMO PAYMENT — No real PIN or money is used.</small>
                            </div>
                        )}

                        {success && (
                            <div className="payment-result">

                                <CheckCircle size={55} />

                                <h2>Payment successful!</h2>

                                <p>Your M-Pesa payment has been recorded.</p>

                                <h3>KES {amount.toLocaleString()}</h3>

                                <p>Booking confirmed. Your bed is reserved.</p>

                                <button
                                    className="payment-button"
                                    onClick={() => navigate("/dashboard")}
                                >
                                    Return to dashboard
                                </button>
                            </div>
                        )}

                        {message && (
                            <p className="booking-message">{message}</p>
                        )}

                    </div>
                </div>

                <p className="booking-disclaimer">
                    HostelHub M-Pesa demonstration. No actual money is transferred.
                </p>

            </div>
        </div>
    );
}

export default Booking;