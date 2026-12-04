import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import HostelDetails from "./pages/HostelDetails";
import Booking from "./pages/Booking";

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/register" element={<Register />} />
                <Route path="/login" element={<Login />} />
                 <Route path="/dashboard" element={<Dashboard />} />
                 <Route path="/hostels/:id" element={<HostelDetails />} />
                 <Route path="/booking" element={<Booking />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;