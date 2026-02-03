import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Upload, User, Mail, Key } from 'lucide-react';
import { getPatients, savePatients, createUser} from '@/data/adminData';
import type { Patient } from '@/data/adminData';
import '../../styles/pages/admin/add-patient.css';

type TabType = 'personal' | 'medical' | 'insurance' | 'consent';

const AddPatient = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>('personal');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [formData, setFormData] = useState({
    // Personal
    firstName: '',
    middleName: '',
    lastName: '',
    dateOfBirth: '',
    gender: '',
    maritalStatus: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    email: '',
    phone: '',
    alternativePhone: '',
    preferredContactMethod: 'phone' as 'phone' | 'email' | 'sms',
    emergencyContactName: '',
    emergencyContactRelationship: '',
    emergencyContactPhone: '',
    emergencyContactEmail: '',
    profilePhoto: '',
    // Medical
    bloodType: '',
    allergies: '',
    currentMedications: '',
    medicalHistory: '',
    // Insurance
    insuranceProvider: '',
    policyNumber: '',
    groupNumber: '',
    primaryInsuredName: '',
    // Access & Roles
    username: '',
    accessEmail: '',
    tempPassword: '',
    confirmPassword: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('File size must be less than 2MB');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, profilePhoto: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (formData.tempPassword !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    const patients = getPatients();
    const newPatient: Patient = {
      id: Date.now().toString(),
      firstName: formData.firstName,
      middleName: formData.middleName,
      lastName: formData.lastName,
      dateOfBirth: formData.dateOfBirth,
      gender: formData.gender,
      maritalStatus: formData.maritalStatus,
      address: formData.address,
      city: formData.city,
      state: formData.state,
      zipCode: formData.zipCode,
      email: formData.email,
      phone: formData.phone,
      alternativePhone: formData.alternativePhone,
      preferredContactMethod: formData.preferredContactMethod,
      emergencyContactName: formData.emergencyContactName,
      emergencyContactRelationship: formData.emergencyContactRelationship,
      emergencyContactPhone: formData.emergencyContactPhone,
      emergencyContactEmail: formData.emergencyContactEmail,
      profilePhoto: formData.profilePhoto,
      bloodType: formData.bloodType,
      allergies: formData.allergies,
      currentMedications: formData.currentMedications,
      medicalHistory: formData.medicalHistory,
      insuranceProvider: formData.insuranceProvider,
      policyNumber: formData.policyNumber,
      groupNumber: formData.groupNumber,
      primaryInsuredName: formData.primaryInsuredName,
      username: formData.username,
      tempPassword: formData.tempPassword,
      requirePasswordChange: true,
      status: 'Active',
      createdAt: new Date().toISOString().split('T')[0],
    };
    
    savePatients([...patients, newPatient]);
    
    // Create user account for patient login
    if (formData.username && formData.tempPassword) {
      createUser({
        username: formData.username,
        email: formData.accessEmail || formData.email,
        password: formData.tempPassword,
        role: 'patient',
        requirePasswordChange: true,
        linkedId: newPatient.id,
      });
    }
    
    navigate('/admin/patients');
  };

  const tabs = [
    { id: 'personal', label: 'Personal Information' },
    { id: 'medical', label: 'Medical Information' },
    { id: 'insurance', label: 'Insurance & Billing' },
    { id: 'consent', label: 'Account Settings' },
  ];

  return (
    <div className="add-patient-page">
      <div className="add-patient-header">
        <button className="back-btn" onClick={() => navigate('/admin/patients')}>
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1>Add Patient</h1>
          <p>Register a new patient in your clinic.</p>
        </div>
      </div>

      <div className="add-patient-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`add-patient-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id as TabType)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="add-patient-form-card">
        {activeTab === 'personal' && (
          <div className="add-patient-section">
            <h2>Personal Information</h2>
            <p className="section-subtitle">Enter the patient's personal details.</p>

            <div className="form-grid three-cols">
              <div className="form-field">
                <label>First Name</label>
                <input
                  type="text"
                  name="firstName"
                  value={formData.firstName}
                  onChange={handleInputChange}
                  placeholder="Enter first name"
                />
              </div>
              <div className="form-field">
                <label>Middle Name (Optional)</label>
                <input
                  type="text"
                  name="middleName"
                  value={formData.middleName}
                  onChange={handleInputChange}
                  placeholder="Enter middle name"
                />
              </div>
              <div className="form-field">
                <label>Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  placeholder="Enter last name"
                />
              </div>
            </div>

            <div className="form-grid three-cols">
              <div className="form-field">
                <label>Date of Birth</label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleInputChange}
                />
              </div>
              <div className="form-field">
                <label>Gender</label>
                <select name="gender" value={formData.gender} onChange={handleInputChange}>
                  <option value="">Select gender</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div className="form-field">
                <label>Marital Status</label>
                <select name="maritalStatus" value={formData.maritalStatus} onChange={handleInputChange}>
                  <option value="">Select status</option>
                  <option value="Single">Single</option>
                  <option value="Married">Married</option>
                  <option value="Divorced">Divorced</option>
                  <option value="Widowed">Widowed</option>
                </select>
              </div>
            </div>

            <div className="form-field full-width">
              <label>Address</label>
              <textarea
                name="address"
                value={formData.address}
                onChange={handleInputChange}
                placeholder="Enter address"
                rows={3}
              />
            </div>

            <div className="form-grid three-cols">
              <div className="form-field">
                <label>City</label>
                <input
                  type="text"
                  name="city"
                  value={formData.city}
                  onChange={handleInputChange}
                  placeholder="Enter city"
                />
              </div>
              <div className="form-field">
                <label>State</label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  placeholder="Enter state"
                />
              </div>
              <div className="form-field">
                <label>Zip Code</label>
                <input
                  type="text"
                  name="zipCode"
                  value={formData.zipCode}
                  onChange={handleInputChange}
                  placeholder="Enter zip code"
                />
              </div>
            </div>

            <div className="form-divider" />

            <h3>Contact Information</h3>

            <div className="form-grid three-cols">
              <div className="form-field">
                <label>Email</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter email address"
                />
              </div>
              <div className="form-field">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Enter phone number"
                />
              </div>
              <div className="form-field">
                <label>Alternative Phone (Optional)</label>
                <input
                  type="tel"
                  name="alternativePhone"
                  value={formData.alternativePhone}
                  onChange={handleInputChange}
                  placeholder="Enter alternative phone"
                />
              </div>
            </div>

            <div className="form-field">
              <label>Preferred Contact Method</label>
              <div className="radio-group">
                <label className="radio-label">
                  <input
                    type="radio"
                    name="preferredContactMethod"
                    value="phone"
                    checked={formData.preferredContactMethod === 'phone'}
                    onChange={handleInputChange}
                  />
                  <span>Phone</span>
                </label>
                <label className="radio-label">
                  <input
                    type="radio"
                    name="preferredContactMethod"
                    value="email"
                    checked={formData.preferredContactMethod === 'email'}
                    onChange={handleInputChange}
                  />
                  <span>Email</span>
                </label>
                <label className="radio-label">
                  <input
                    type="radio"
                    name="preferredContactMethod"
                    value="sms"
                    checked={formData.preferredContactMethod === 'sms'}
                    onChange={handleInputChange}
                  />
                  <span>SMS</span>
                </label>
              </div>
            </div>

            <div className="form-divider" />

            <h3>Emergency Contact</h3>

            <div className="form-grid">
              <div className="form-field">
                <label>Contact Name</label>
                <input
                  type="text"
                  name="emergencyContactName"
                  value={formData.emergencyContactName}
                  onChange={handleInputChange}
                  placeholder="Enter emergency contact name"
                />
              </div>
              <div className="form-field">
                <label>Relationship</label>
                <input
                  type="text"
                  name="emergencyContactRelationship"
                  value={formData.emergencyContactRelationship}
                  onChange={handleInputChange}
                  placeholder="Enter relationship"
                />
              </div>
              <div className="form-field">
                <label>Phone Number</label>
                <input
                  type="tel"
                  name="emergencyContactPhone"
                  value={formData.emergencyContactPhone}
                  onChange={handleInputChange}
                  placeholder="Enter emergency contact phone"
                />
              </div>
              <div className="form-field">
                <label>Email (Optional)</label>
                <input
                  type="email"
                  name="emergencyContactEmail"
                  value={formData.emergencyContactEmail}
                  onChange={handleInputChange}
                  placeholder="Enter emergency contact email"
                />
              </div>
            </div>

            <div className="form-divider" />

            <h3>Profile Photo</h3>

            <div className="profile-photo-section">
              <div className="profile-photo-preview">
                {formData.profilePhoto ? (
                  <img src={formData.profilePhoto} alt="Profile preview" />
                ) : (
                  <Upload size={24} />
                )}
              </div>
              <div className="profile-photo-actions">
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/gif"
                  onChange={handlePhotoUpload}
                  style={{ display: 'none' }}
                />
                <button 
                  type="button" 
                  className="upload-photo-btn"
                  onClick={() => fileInputRef.current?.click()}
                >
                  Upload Photo
                </button>
                <span className="photo-hint">Upload a profile photo. JPG, PNG or GIF. Max 2MB.</span>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'medical' && (
          <div className="add-patient-section">
            <h2>Medical Information</h2>
            <p className="section-subtitle">Enter the patient's medical details.</p>

            <div className="form-grid">
              <div className="form-field">
                <label>Blood Type</label>
                <select name="bloodType" value={formData.bloodType} onChange={handleInputChange}>
                  <option value="">Select blood type</option>
                  <option value="A+">A+</option>
                  <option value="A-">A-</option>
                  <option value="B+">B+</option>
                  <option value="B-">B-</option>
                  <option value="AB+">AB+</option>
                  <option value="AB-">AB-</option>
                  <option value="O+">O+</option>
                  <option value="O-">O-</option>
                </select>
              </div>
            </div>

            <div className="form-field full-width">
              <label>Allergies</label>
              <textarea
                name="allergies"
                value={formData.allergies}
                onChange={handleInputChange}
                placeholder="List any known allergies"
                rows={3}
              />
            </div>

            <div className="form-field full-width">
              <label>Current Medications</label>
              <textarea
                name="currentMedications"
                value={formData.currentMedications}
                onChange={handleInputChange}
                placeholder="List current medications"
                rows={3}
              />
            </div>

            <div className="form-field full-width">
              <label>Medical History</label>
              <textarea
                name="medicalHistory"
                value={formData.medicalHistory}
                onChange={handleInputChange}
                placeholder="Enter relevant medical history"
                rows={5}
              />
            </div>
          </div>
        )}

        {activeTab === 'insurance' && (
          <div className="add-patient-section">
            <h2>Insurance & Billing</h2>
            <p className="section-subtitle">Enter the patient's insurance information.</p>

            <div className="form-grid">
              <div className="form-field">
                <label>Insurance Provider</label>
                <input
                  type="text"
                  name="insuranceProvider"
                  value={formData.insuranceProvider}
                  onChange={handleInputChange}
                  placeholder="Enter insurance provider"
                />
              </div>
              <div className="form-field">
                <label>Policy Number</label>
                <input
                  type="text"
                  name="policyNumber"
                  value={formData.policyNumber}
                  onChange={handleInputChange}
                  placeholder="Enter policy number"
                />
              </div>
              <div className="form-field">
                <label>Group Number</label>
                <input
                  type="text"
                  name="groupNumber"
                  value={formData.groupNumber}
                  onChange={handleInputChange}
                  placeholder="Enter group number"
                />
              </div>
              <div className="form-field">
                <label>Primary Insured Name</label>
                <input
                  type="text"
                  name="primaryInsuredName"
                  value={formData.primaryInsuredName}
                  onChange={handleInputChange}
                  placeholder="Enter primary insured name"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'consent' && (
          <div className="add-patient-section">
            <h2>Access & Roles</h2>
            <p className="section-subtitle">Set up system access and role permissions</p>

            <div className="form-grid">
              <div className="form-field">
                <label>Username</label>
                <div className="input-with-icon">
                  <User size={18} className="input-icon" />
                  <input
                    type="text"
                    name="username"
                    value={formData.username}
                    onChange={handleInputChange}
                    placeholder="Enter username"
                  />
                </div>
              </div>
              <div className="form-field">
                <label>Email for Access</label>
                <div className="input-with-icon">
                  <Mail size={18} className="input-icon" />
                  <input
                    type="email"
                    name="accessEmail"
                    value={formData.accessEmail}
                    onChange={handleInputChange}
                    placeholder="Enter email address"
                  />
                </div>
              </div>
              <div className="form-field">
                <label>Temporary Password</label>
                <div className="input-with-icon">
                  <Key size={18} className="input-icon" />
                  <input
                    type="password"
                    name="tempPassword"
                    value={formData.tempPassword}
                    onChange={handleInputChange}
                    placeholder="Enter temporary password"
                  />
                </div>
              </div>
              <div className="form-field">
                <label>Confirm Password</label>
                <div className="input-with-icon">
                  <Key size={18} className="input-icon" />
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleInputChange}
                    placeholder="Confirm password"
                  />
                </div>
              </div>
            </div>

          </div>
        )}

        <div className="form-actions">
          <button className="cancel-btn" onClick={() => navigate('/admin/patients')}>
            Cancel
          </button>
          <button className="save-btn" onClick={handleSave}>
            Register Patient
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddPatient;
