import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/common/Header';
import '../styles/pages/home.css';
import '../styles/pages/BookingConfirmation.css';

const BookingConfirmation: React.FC = () => {
  const navigate = useNavigate();
  const [isCalendarHovered, setIsCalendarHovered] = useState(false);
  const [isAppointmentHovered, setIsAppointmentHovered] = useState(false);

  const handleBack = () => {
    window.history.back();
  };

  const handleDashboard = () => {
    navigate('/');
  };

  const handleAddToCalendar = () => {
    const start = new Date('2023-08-30T10:00:00');
    const end = new Date('2023-08-30T11:00:00');
    const title = 'Appointment with Dr. Pertunia H Mathibe';
    const details = 'Medical Aesthetics Doctor - Video Consulting';
    const location = 'Video Call';
    const url = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${start.toISOString().slice(0,19).replace(/[:-]/g,'')}/${end.toISOString().slice(0,19).replace(/[:-]/g,'')}&details=${encodeURIComponent(details)}&location=${encodeURIComponent(location)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="home-page">
      <Header />
      <div className="booking-confirmation-wrapper">
        {/* Success Message */}
        <div className="success-content">
          {/* Green tick circle with white tick */}
          <div className="tick-circle">
            <span className="tick">&#10003;</span>
          </div>
          <h4>Your Appointment Booked Successfully</h4>
        </div>
        {/* Booking Card */}
        <div className="card booking-card">
          <div className="card-body booking-card-body booking-list-body">
            {/* Doctor Info */}
            <div className="booking-doctor-left booking-success-info">
              <div className="booking-doctor-img">
                <img
                  src="https://via.placeholder.com/85"
                  alt="Doctor"
                  className="img-fluid"
                />
              </div>
              <div className="booking-doctor-info">
                <h4>Dr. Pertunia H Mathibe</h4>
                <p>Medical Aesthetics Doctor</p>
                <p className="booking-doctor-location">
                  <i className="feather icon-map-pin"></i>
                  521 Jacqueline Drive, Garsfontein, Pretoria, South Africa 0081
                </p>
              </div>
            </div>
            {/* Booking Details */}
            <div className="booking-list">
              <div className="booking-date-list consultation-date-list">
                <ul>
                  <li>
                    Booking Date: <span>Sun, 30 Aug 2023</span>
                  </li>
                  <li>
                    Booking Time: <span>10:00 AM – 11:00 AM</span>
                  </li>
                  <li>
                    Type of Consultation:
                    <span>
                      <i className="feather icon-video"></i> Video Consulting
                    </span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        {/* Buttons */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "16px",
            marginTop: "20px",
            position: "relative",
            zIndex: 10,
          }}
        >
          <button 
            className="btn btn-primary prime-btn" 
            type="button" 
            onClick={handleAddToCalendar}
            onMouseEnter={() => setIsCalendarHovered(true)}
            onMouseLeave={() => setIsCalendarHovered(false)}
            style={{ 
              borderColor: isCalendarHovered ? '#0056b3' : 'initial',
              transition: 'border-color 0.2s ease, transform 0.2s ease',
              transform: isCalendarHovered ? 'scale(1.05)' : 'scale(1)',
              fontWeight: 600, // semi-bold
            }}
          >
            Add to Google Calendar
          </button>
          <button 
            className="btn btn-light" 
            type="button" 
            onClick={handleBack}
            onMouseEnter={() => setIsAppointmentHovered(true)}
            onMouseLeave={() => setIsAppointmentHovered(false)}
            style={{ 
              borderColor: isAppointmentHovered ? '#007bff' : '#b0b0b0', // grey by default, blue on hover
              color: isAppointmentHovered ? '#007bff' : 'initial', // blue text on hover
              transition: 'border-color 0.2s ease, color 0.2s ease',
              fontWeight: 600, // semi-bold
            }}
          >
            Appointment
          </button>
        </div>
        {/* Dashboard Back Link */}
        <div className="success-dashboard-link">
          <button onClick={handleDashboard}>
            ← Back to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmation;
