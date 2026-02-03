import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Upload } from 'lucide-react';
import '../../styles/pages/admin/add-doctor.css';
import { useData } from '@/contexts/AppDataProvider';
import type { IDoctor, IDoctorCreate, IUser } from '@/contexts/Entities';
import { useUpload } from '@/contexts/UploadContext';

type TabType = 'personal' | 'professional' | 'account';

const AddDoctor = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>('personal');
  const { specialties, fetchSpecialties } = useData();
  const [isUploading, setIsUploading] = useState(false);
  const { uploadImage } = useUpload();
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!specialties?.length) {
      fetchSpecialties();
    }
  }, [specialties?.length, fetchSpecialties]);
  
  
  const fileInputRef = useRef<HTMLInputElement>(null);

  const  { createDoctor }  = useData()

  const [formData, setFormData] = useState({
    // Personal
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    gender: '',
    address: '',
    city: '',
    state: '',
    zipCode: '',
    email: '',
    phone: '',
    emergencyContactName: '',
    emergencyContactPhone: '',
    profilePhoto: '',
    // Professional
    primarySpecialization: '',
    secondarySpecialization: '',
    licenseNumber: '',
    licenseExpiry: '',
    qualifications: '',
    experience: '',
    education: '',
    // Account
    username: '',
    tempPassword: '',
    permissions: {
      patientRecords: false,
      prescriptions: false,
      billing: false,
      reports: false,
    },
    notifications: {
      appointments: true,
      patientUpdates: true,
      system: true,
    },
  });

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
  
    // Personal
    if (!formData.firstName.trim()) newErrors.firstName = 'First name is required';
    if (!formData.lastName.trim()) newErrors.lastName = 'Last name is required';
    if (!formData.email.trim()) newErrors.email = 'Email is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
  
    // Professional
    if (!formData.primarySpecialization)
      newErrors.primarySpecialization = 'Primary specialization is required';
  
    if (!formData.licenseNumber.trim())
      newErrors.licenseNumber = 'Medical license number is required';
  
    if (!formData.licenseExpiry)
      newErrors.licenseExpiry = 'License expiry date is required';
  
    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required';
    }
    
    // Account
    if (!formData.username.trim())
      newErrors.username = 'Username is required';
  
    if (!formData.tempPassword.trim())
      newErrors.tempPassword = 'Temporary password is required';
  
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };
  

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePermissionChange = (key: keyof typeof formData.permissions) => {
    setFormData(prev => ({
      ...prev,
      permissions: { ...prev.permissions, [key]: !prev.permissions[key] },
    }));
  };

  const handleNotificationChange = (key: keyof typeof formData.notifications) => {
    setFormData(prev => ({
      ...prev,
      notifications: { ...prev.notifications, [key]: !prev.notifications[key] },
    }));
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        alert('File size must be less than 2MB');
        return;
      }

      setIsUploading(true);


      try {
        // Upload to backend
        const result = await uploadImage(file);
        if (result?.url) {

          setFormData(prev => ({ ...prev, profilePhoto: result.url }));
        } else {
          console.error('Image upload failed');
          alert('Image upload failed. Try again.');
        }
      } catch (err) {
        console.error('Upload error:', err);
        alert('Image upload failed. Try again.');
      } finally {
        setIsUploading(false);
      }
    }
  };

  

  const handleSave = async () => {
    if (!validateForm()) return;
  
    const payload: any = {
      ...formData,
      full_name: `${formData.firstName} ${formData.lastName}`,
      password: formData.tempPassword,
      phone_number: formData.phone,
      address: formData.address,
      experience: formData.experience === '' ? null : Number(formData.experience),

    };

    
    
  
    if (!payload.dateOfBirth) {
      delete payload.dateOfBirth;
    }
  
    delete payload.tempPassword;
    delete payload.phone;
  
    const result = await createDoctor(payload);
  
    if (!result?.success) {
      // if (result?.errors) {
      //   setErrors(result.errors);
      // }
      return;
    }
  
    navigate('/admin/doctors');
  };
  
  
  

  const tabs = [
    { id: 'personal', label: 'Personal Information' },
    { id: 'professional', label: 'Professional Details' },
    { id: 'account', label: 'Account Settings' },
  ];

  return (
    <div className="add-doctor-page">
      <div className="add-doctor-header">
        <button className="back-btn" onClick={() => navigate('/admin/doctors')}>
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1>Add Doctor</h1>
          <p>Add a new doctor to your clinic.</p>
        </div>
      </div>

      <div className="add-doctor-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`add-doctor-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id as TabType)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="add-doctor-form-card">
        {activeTab === 'personal' && (
          <div className="add-doctor-section">
            <h2>Personal Information</h2>
            <p className="section-subtitle">Enter the doctor's personal details.</p>

            <div className="form-grid">
            <div className="form-field">
              <label>First Name *</label>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleInputChange}
                placeholder="Enter first name"

                className={errors.firstName ? 'input-error' : ''}
              />
              {errors.firstName && <span className="error-text">{errors.firstName}</span>}
            </div>

              <div className="form-field">
                <label>Last Name *</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  placeholder="Enter last name"
                  className={errors.lastName ? 'input-error' : ''}

                />
                {errors.lastName && <span className="error-text">{errors.lastName}</span>}

              </div>
              <div className="form-field">
                <label>Date of Birth *</label>
                <input
                  type="date"
                  name="dateOfBirth"
                  value={formData.dateOfBirth}
                  onChange={handleInputChange}
                />
                {errors.dateOfBirth && <span className="error-text">{errors.dateOfBirth}</span>}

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

            <div className="form-grid">
              <div className="form-field">
                <label>Email *</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  placeholder="Enter email address"
                  className={errors.email ? 'input-error' : ''}

                />
                {errors.email && <span className="error-text">{errors.email}</span>}

              </div>
              <div className="form-field">
                <label>Phone Number *</label>
                <input
                  type="tel"
                  name="phone"
                  value={formData.phone}
                  onChange={handleInputChange}
                  placeholder="Enter phone number"
                  className={errors.phone ? 'input-error' : ''}

                />
                {errors.phone && <span className="error-text">{errors.phone}</span>}

              </div>
              <div className="form-field">
                <label>Emergency Contact Name</label>
                <input
                  type="text"
                  name="emergencyContactName"
                  value={formData.emergencyContactName}
                  onChange={handleInputChange}
                  placeholder="Enter emergency contact name"
                />
              </div>
              <div className="form-field">
                <label>Emergency Contact Phone</label>
                <input
                  type="tel"
                  name="emergencyContactPhone"
                  value={formData.emergencyContactPhone}
                  onChange={handleInputChange}
                  placeholder="Enter emergency contact phone"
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

        {activeTab === 'professional' && (
          <div className="add-doctor-section">
            <h2>Professional Details</h2>
            <p className="section-subtitle">Enter the doctor's professional information.</p>

            <div className="form-grid">
              <div className="form-field">
                <label>Primary Specialization *</label>
                <select
                  name="primarySpecialization"
                  value={formData.primarySpecialization}
                  onChange={handleInputChange}
                  className={`input ${errors.primarySpecialization ? 'input-error' : ''}`}

                >
                  <option value="">Select specialization</option>
                  {specialties.map((spec) => (
                    <option key={spec.code} value={spec.code}>{spec.label}</option>
                  ))}
                </select>
                {errors.primarySpecialization && (
                  <span className="error-text">
                    {errors.primarySpecialization}
                  </span>
                )}
              </div>
              <div className="form-field">
                <label>Secondary Specialization (Optional)</label>
                <select
                  name="secondarySpecialization"
                  value={formData.secondarySpecialization}
                  onChange={handleInputChange}
                >
                  <option value="">Select specialization</option>
                  {specialties.map((spec) => (
                    <option key={spec.code} value={spec.code}>{spec.label}</option>
                  ))}
                </select>
              </div>
              <div className="form-field">
                <label>Medical License Number *</label>
                <input
                  type="text"
                  name="licenseNumber"
                  value={formData.licenseNumber}
                  onChange={handleInputChange}
                  placeholder="Enter license number"
                  className={`input ${errors.licenseNumber ? 'input-error' : ''}`}

                />
                 {errors.licenseNumber && (
                    <span className="error-text">{errors.licenseNumber}</span>
                  )}
              </div>
              <div className="form-field">
                <label>License Expiry Date *</label>
                <input
                  type="date"
                  name="licenseExpiry"
                  value={formData.licenseExpiry}
                  onChange={handleInputChange}
                  className={`input ${errors.licenseExpiry ? 'input-error' : ''}`}

                />
                {errors.licenseExpiry && (
                  <span className="error-text">{errors.licenseExpiry}</span>
                )}
              </div>
            </div>

            <div className="form-field full-width">
              <label>Qualifications</label>
              <textarea
                name="qualifications"
                value={formData.qualifications}
                onChange={handleInputChange}
                placeholder="Enter qualifications (MD, PhD, etc.)"
                rows={3}
              />
            </div>

            <div className="form-field full-width">
              <label>Years of Experience</label>
              <input
                type="number"
                name="experience"
                value={formData.experience}
                onChange={handleInputChange}
                placeholder="Enter years of experience"
              />
            </div>

            <div className="form-divider" />

            <h3>Education & Training</h3>

            <div className="form-field full-width">
              <label>Education</label>
              <textarea
                name="education"
                value={formData.education}
                onChange={handleInputChange}
                placeholder="Enter education details"
                rows={3}
              />
            </div>
          </div>
        )}

        {activeTab === 'account' && (
          <div className="add-doctor-section">
            <h2>Account Settings</h2>
            <p className="section-subtitle">Configure the doctor's account and system access.</p>

            <div className="form-grid">
              <div className="form-field">
                <label>Username *</label>
                <input
                  type="text"
                  name="username"
                  value={formData.username}
                  onChange={handleInputChange}
                  placeholder="Enter username"
                  className={`input ${errors.username ? 'input-error' : ''}`}
                />
                {errors.username && (
                  <span className="error-text">{errors.username}</span>
                )}
              </div>
              <div className="form-field">
                <label>Temporary Password *</label>
                <input
                  type="password"
                  name="tempPassword"
                  value={formData.tempPassword}
                  onChange={handleInputChange}
                  placeholder="Enter temporary password"
                  className={`input ${errors.tempPassword ? 'input-error' : ''}`}
                />
                {errors.tempPassword && (
                  <span className="error-text">{errors.tempPassword}</span>
                )}
              </div>
            </div>

            <div className="form-field full-width">
              <label>Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder="Enter email address"
              />
              <span className="form-hint">This will be used for login and notifications.</span>
            </div>

            <div className="form-divider" />

            <h3>System Access</h3>

            <div className="toggle-list">
              <div className="toggle-item">
                <div className="toggle-info">
                  <span className="toggle-title">Patient Records</span>
                  <span className="toggle-desc">Allow access to patient records</span>
                </div>
                <button
                  type="button"
                  className={`toggle-btn ${formData.permissions.patientRecords ? 'active' : ''}`}
                  onClick={() => handlePermissionChange('patientRecords')}
                >
                  <span className="toggle-thumb" />
                </button>
              </div>
              <div className="toggle-item">
                <div className="toggle-info">
                  <span className="toggle-title">Prescriptions</span>
                  <span className="toggle-desc">Allow creating and managing prescriptions</span>
                </div>
                <button
                  type="button"
                  className={`toggle-btn ${formData.permissions.prescriptions ? 'active' : ''}`}
                  onClick={() => handlePermissionChange('prescriptions')}
                >
                  <span className="toggle-thumb" />
                </button>
              </div>
              <div className="toggle-item">
                <div className="toggle-info">
                  <span className="toggle-title">Billing</span>
                  <span className="toggle-desc">Allow access to billing information</span>
                </div>
                <button
                  type="button"
                  className={`toggle-btn ${formData.permissions.billing ? 'active' : ''}`}
                  onClick={() => handlePermissionChange('billing')}
                >
                  <span className="toggle-thumb" />
                </button>
              </div>
              <div className="toggle-item">
                <div className="toggle-info">
                  <span className="toggle-title">Reports</span>
                  <span className="toggle-desc">Allow access to reports and analytics</span>
                </div>
                <button
                  type="button"
                  className={`toggle-btn ${formData.permissions.reports ? 'active' : ''}`}
                  onClick={() => handlePermissionChange('reports')}
                >
                  <span className="toggle-thumb" />
                </button>
              </div>
            </div>

            <div className="form-divider" />

            <h3>Notifications</h3>

            <div className="toggle-list">
              <div className="toggle-item">
                <div className="toggle-info">
                  <span className="toggle-title">Appointment Notifications</span>
                  <span className="toggle-desc">Receive notifications for new appointments</span>
                </div>
                <button
                  type="button"
                  className={`toggle-btn ${formData.notifications.appointments ? 'active' : ''}`}
                  onClick={() => handleNotificationChange('appointments')}
                >
                  <span className="toggle-thumb" />
                </button>
              </div>
              <div className="toggle-item">
                <div className="toggle-info">
                  <span className="toggle-title">Patient Updates</span>
                  <span className="toggle-desc">Receive notifications for patient updates</span>
                </div>
                <button
                  type="button"
                  className={`toggle-btn ${formData.notifications.patientUpdates ? 'active' : ''}`}
                  onClick={() => handleNotificationChange('patientUpdates')}
                >
                  <span className="toggle-thumb" />
                </button>
              </div>
              <div className="toggle-item">
                <div className="toggle-info">
                  <span className="toggle-title">System Notifications</span>
                  <span className="toggle-desc">Receive system and administrative notifications</span>
                </div>
                <button
                  type="button"
                  className={`toggle-btn ${formData.notifications.system ? 'active' : ''}`}
                  onClick={() => handleNotificationChange('system')}
                >
                  <span className="toggle-thumb" />
                </button>
              </div>
            </div>
          </div>
        )}

        <div className="form-actions">
          <button className="cancel-btn" onClick={() => navigate('/admin/doctors')}>
            Cancel
          </button>
          <button className="save-btn" onClick={handleSave}>
            Save Doctor
          </button>
        </div>
      </div>
    </div>
  );
};

export default AddDoctor;
