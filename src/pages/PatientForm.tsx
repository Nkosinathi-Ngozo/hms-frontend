import { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Calendar, Clock, DollarSign, User } from 'lucide-react';
import Header from '../components/common/Header';
import type { Doctor, TimeSlot, PatientInfo } from '../types';
import '../styles/pages/booking.css';
import '../styles/pages/patient-form.css';
import logger from '../utils/logger';

const PatientForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { doctor, selectedDate, selectedSlot } = location.state as {
    doctor: Doctor;
    selectedDate: Date;
    selectedSlot: TimeSlot;
  } || {};

  const [formData, setFormData] = useState<PatientInfo>({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    paymentType: 'cash',
    medicalAidId: '',
  });

  const [errors, setErrors] = useState<Partial<PatientInfo>>({});

  if (!doctor || !selectedDate || !selectedSlot) {
    navigate('/search');
    return null;
  }

  const validateForm = (): boolean => {
    const newErrors: Partial<PatientInfo> = {};
    
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (formData.paymentType === 'medical-aid' && !formData.medicalAidId?.trim()) {
      newErrors.medicalAidId = 'Medical Aid ID is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleInputChange = (field: keyof PatientInfo, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = () => {
    if (!validateForm()) {
      logger.warn('Form validation failed', { errors }, 'PatientForm');
      return;
    }

    logger.info('Patient form submitted', { formData }, 'PatientForm');
    navigate('/booking/review', {
      state: { doctor, selectedDate, selectedSlot, patientInfo: formData }
    });
  };

  return (
    <div className="patient-form-page booking-page">
      <Header />

      <div className="booking-nav-container">
        <div className="booking-back-wrapper">
          <button className="booking-back" onClick={() => navigate(-1)}>
            <ArrowLeft size={16} />
            Back
          </button>
    </div>

  </div>
      
      <div className="booking-container">
        <main className="booking-main">
          <h1 className="booking-title">Patient Information</h1>

          <div className="form-card">
            <div className="form-grid">
              <div className="form-group">
                <label className="form-label">
                  First Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  className={`form-input ${errors.firstName ? 'error' : ''}`}
                  placeholder="Enter first name"
                  value={formData.firstName}
                  onChange={(e) => handleInputChange('firstName', e.target.value)}
                />
                {errors.firstName && <span className="form-error">{errors.firstName}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">
                  Last Name <span className="required">*</span>
                </label>
                <input
                  type="text"
                  className={`form-input ${errors.lastName ? 'error' : ''}`}
                  placeholder="Enter last name"
                  value={formData.lastName}
                  onChange={(e) => handleInputChange('lastName', e.target.value)}
                />
                {errors.lastName && <span className="form-error">{errors.lastName}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">
                  Phone Number <span className="required">*</span>
                </label>
                <input
                  type="tel"
                  className={`form-input ${errors.phone ? 'error' : ''}`}
                  placeholder="Enter phone number"
                  value={formData.phone}
                  onChange={(e) => handleInputChange('phone', e.target.value)}
                />
                {errors.phone && <span className="form-error">{errors.phone}</span>}
              </div>

              <div className="form-group">
                <label className="form-label">
                  Email Address <span className="required">*</span>
                </label>
                <input
                  type="email"
                  className={`form-input ${errors.email ? 'error' : ''}`}
                  placeholder="Enter email address"
                  value={formData.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                />
                {errors.email && <span className="form-error">{errors.email}</span>}
              </div>

              <div className="form-group full-width">
                <label className="form-label">
                  Payment Type <span className="required">*</span>
                </label>
                <div className="payment-options">
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentType"
                      checked={formData.paymentType === 'cash'}
                      onChange={() => handleInputChange('paymentType', 'cash')}
                    />
                    <span>Cash</span>
                  </label>
                  <label className="payment-option">
                    <input
                      type="radio"
                      name="paymentType"
                      checked={formData.paymentType === 'medical-aid'}
                      onChange={() => handleInputChange('paymentType', 'medical-aid')}
                    />
                    <span>Medical Aid</span>
                  </label>
                </div>
              </div>

              {formData.paymentType === 'medical-aid' && (
                <div className="form-group full-width medical-aid-field">
                  <label className="form-label">
                    Medical Aid ID <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    className={`form-input ${errors.medicalAidId ? 'error' : ''}`}
                    placeholder="Enter medical aid ID"
                    value={formData.medicalAidId}
                    onChange={(e) => handleInputChange('medicalAidId', e.target.value)}
                  />
                  {errors.medicalAidId && <span className="form-error">{errors.medicalAidId}</span>}
                </div>
              )}
            </div>

            <div className="form-actions">
              <button className="booking-next-btn" onClick={handleSubmit}>
                Review
                <ArrowRight size={18} />
              </button>
            </div>
          </div>
        </main>

        <aside className="doctor-sidebar">
          <div className="selected-doctor-card">
            <h3 className="selected-doctor-title">Appointment Summary</h3>
            <div className="selected-doctor-avatar">
              <User size={32} strokeWidth={1} />
            </div>
            <h4 className="selected-doctor-name">{doctor.name}</h4>
            <p className="selected-doctor-specialty">{doctor.specialty}</p>
            
            <div className="selected-doctor-details">
              <div className="selected-doctor-detail">
                <Calendar size={16} />
                <span>{new Date(selectedDate).toLocaleDateString('en-GB', { 
                  weekday: 'long', 
                  day: 'numeric', 
                  month: 'long', 
                  year: 'numeric' 
                })}</span>
              </div>
              <div className="selected-doctor-detail">
                <Clock size={16} />
                <span>{selectedSlot.time}</span>
              </div>
              <div className="selected-doctor-detail">
                <DollarSign size={16} />
                <span>R{doctor.consultationFee}</span>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default PatientForm;