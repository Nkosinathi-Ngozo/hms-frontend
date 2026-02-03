import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, Stethoscope, Calendar, User, Clock, DollarSign, CheckCircle } from 'lucide-react';
import Header from '../components/common/Header';
import type { Doctor, TimeSlot, PatientInfo } from '../types';
import '../styles/pages/booking.css';
import '../styles/pages/review.css';
import logger from '../utils/logger';

const ReviewBooking = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { doctor, selectedDate, selectedSlot, patientInfo } = location.state as {
    doctor: Doctor;
    selectedDate: Date;
    selectedSlot: TimeSlot;
    patientInfo: PatientInfo;
  } || {};

  const [showSuccess, setShowSuccess] = useState(false);

  if (!doctor || !selectedDate || !selectedSlot || !patientInfo) {
    navigate('/search');
    return null;
  }

  const handleConfirm = () => {
    logger.info('Booking confirmed', { 
      doctor: doctor.name, 
      date: selectedDate, 
      slot: selectedSlot.time,
      patient: `${patientInfo.firstName} ${patientInfo.lastName}`
    }, 'ReviewBooking');
    setShowSuccess(true);
  };

  const handleGoHome = () => {
    navigate('/booking/confirmation');
  };

  const formatDate = (date: Date) => {
    return new Date(date).toLocaleDateString('en-GB', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <div className="review-page booking-page">
      <Header />

      <div className="booking-container">
        <main className="booking-main">
            <button className="booking-back" onClick={() => navigate(-1)}>
        <ArrowLeft size={16} />
        Back
      </button>
          <h1 className="booking-title">Review Your Booking</h1>

          <div className="review-card">
            {/* Doctor Information */}
            <div className="review-section">
              <h2 className="review-section-title">
                <Stethoscope size={18} />
                Doctor Information
              </h2>
              <div className="review-grid">
                <div className="review-item">
                  <span className="review-item-label">Doctor Name</span>
                  <span className="review-item-value">{doctor.name}</span>
                </div>
                <div className="review-item">
                  <span className="review-item-label">Specialty</span>
                  <span className="review-item-value">{doctor.specialty}</span>
                </div>
                <div className="review-item">
                  <span className="review-item-label">Location</span>
                  <span className="review-item-value">{doctor.address}</span>
                </div>
                <div className="review-item">
                  <span className="review-item-label">Consultation Fee</span>
                  <span className="review-item-value highlight">R{doctor.consultationFee}</span>
                </div>
              </div>
            </div>

            {/* Appointment Details */}
            <div className="review-section">
              <h2 className="review-section-title">
                <Calendar size={18} />
                Appointment Details
              </h2>
              <div className="review-grid">
                <div className="review-item">
                  <span className="review-item-label">Date</span>
                  <span className="review-item-value">{formatDate(selectedDate)}</span>
                </div>
                <div className="review-item">
                  <span className="review-item-label">Time</span>
                  <span className="review-item-value highlight">{selectedSlot.time}</span>
                </div>
              </div>
            </div>

            {/* Patient Information */}
            <div className="review-section">
              <h2 className="review-section-title">
                <User size={18} />
                Patient Information
              </h2>
              <div className="review-grid">
                <div className="review-item">
                  <span className="review-item-label">First Name</span>
                  <span className="review-item-value">{patientInfo.firstName}</span>
                </div>
                <div className="review-item">
                  <span className="review-item-label">Last Name</span>
                  <span className="review-item-value">{patientInfo.lastName}</span>
                </div>
                <div className="review-item">
                  <span className="review-item-label">Phone Number</span>
                  <span className="review-item-value">{patientInfo.phone}</span>
                </div>
                <div className="review-item">
                  <span className="review-item-label">Email Address</span>
                  <span className="review-item-value">{patientInfo.email}</span>
                </div>
                <div className="review-item">
                  <span className="review-item-label">Payment Type</span>
                  <span className="review-item-value">
                    {patientInfo.paymentType === 'medical-aid' ? 'Medical Aid' : 'Cash'}
                  </span>
                </div>
                {patientInfo.paymentType === 'medical-aid' && (
                  <div className="review-item">
                    <span className="review-item-label">Medical Aid ID</span>
                    <span className="review-item-value">{patientInfo.medicalAidId}</span>
                  </div>
                )}
              </div>
            </div>

            <div className="review-actions">
              <button className="btn-edit" onClick={() => navigate(-1)}>
                Edit Information
              </button>
              <button className="btn-confirm" onClick={handleConfirm}>
                Confirm Booking
              </button>
            </div>
          </div>
        </main>

    
      </div>

      {/* Success Modal for booking
      Amu to create new page for this.*/}
      {showSuccess && (
        <div className="success-overlay">
            <div className="success-modal">

            <div className="success-icon-wrapper">
                <div className="success-icon-circle">
                <CheckCircle size={42} strokeWidth={1.6} />
                </div>
            </div>

            <h2 className="success-title">Booking Confirmed</h2>

            <p className="success-message">
                Your appointment with <strong>{doctor.name}</strong> has been booked for 
                <br />
                <span className="success-highlight">
                {formatDate(selectedDate)} at {selectedSlot.time}
                </span>
            </p>

            <button className="success-btn" onClick={handleGoHome}>
                Go to Home
            </button>
            </div>
        </div>
        )}

    </div>
  );
};

export default ReviewBooking;