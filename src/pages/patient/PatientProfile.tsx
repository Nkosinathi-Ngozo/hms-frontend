import { useState, useEffect } from 'react';
import { 
  Upload, 
  Trash2, 
  ChevronDown, 
  ChevronUp,
  X,
  Phone
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import '../../styles/pages/patient/patient-profile.css';
import { useData } from '@/contexts/AppDataProvider';

interface ProfileForm {
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  mobileNumber: string;
  email: string;
  bloodGroup: string;
  gender: string;
  idNumber: string;
  address: string;
  city: string;
  state: string;
  suburb: string;
  postalCode: string;
  hasMedicalAid: boolean | null;
  medicalAidNumber: string;
  medicalAidProvider: string;
}

interface PatientProfileProps {
  onImageUpdate?: (image: string | null) => void;
}

const PatientProfile = ({ onImageUpdate }: PatientProfileProps) => {
  const { toast } = useToast();
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const { fetchMyProfile, myProfile } = useData();
  
  const [form, setForm] = useState<ProfileForm>({
    firstName: '',
    lastName: '',
    dateOfBirth: '',
    mobileNumber: '',
    email: '',
    bloodGroup: '',
    gender: '',
    idNumber: '',
    address: '',
    city: '',
    state: '',
    suburb: '',
    postalCode: '',
    hasMedicalAid: null,
    medicalAidNumber: '',
    medicalAidProvider: ''
  });

  useEffect(() => {
    fetchMyProfile().catch(() => {});
}, []);


  useEffect(() => {
    if (myProfile) {
      setForm(prev => ({
        ...prev,
        firstName: myProfile.first_name || '',
        lastName: myProfile.last_name || '',
        mobileNumber: myProfile.mobile_number || '',
        email: myProfile.email || '',
        idNumber: myProfile.id_number || ''
      }));
    }
    const storedImage = sessionStorage.getItem('patientProfileImage');
    if (storedImage) {
      setProfileImage(storedImage);
    }
  }, [myProfile]);

  const [sections, setSections] = useState({
    information: true,
    address: true,
    medicalAid: true
  });

  const [showPhoneOtpModal, setShowPhoneOtpModal] = useState(false);
  const [phoneOtp, setPhoneOtp] = useState(['', '', '', '', '']);
  const [isPhoneVerified, setIsPhoneVerified] = useState(false);

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const genders = ['Male', 'Female', 'Other', 'Prefer not to say'];

  const handleInputChange = (field: keyof ProfileForm, value: string | boolean | null) => {
    const newForm = { ...form, [field]: value };
    setForm(newForm);
    // Save to sessionStorage so dashboard can read gender/DOB
    sessionStorage.setItem('patientProfile', JSON.stringify(newForm));
  };

  const toggleSection = (section: keyof typeof sections) => {
    setSections({ ...sections, [section]: !sections[section] });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const imageData = reader.result as string;
        setProfileImage(imageData);
        onImageUpdate?.(imageData);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setProfileImage(null);
    onImageUpdate?.(null);
  };

  const handleVerifyPhone = () => {
    if (form.mobileNumber) {
      setShowPhoneOtpModal(true);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (value.length <= 1) {
      const newOtp = [...phoneOtp];
      newOtp[index] = value;
      setPhoneOtp(newOtp);

      // Auto-focus next input
      if (value && index < 4) {
        const nextInput = document.getElementById(`otp-${index + 1}`);
        nextInput?.focus();
      }
    }
  };

  const handleVerifyOtp = () => {
    const otpValue = phoneOtp.join('');
    if (otpValue.length === 5) {
      // Simulate OTP verification
      setIsPhoneVerified(true);
      setShowPhoneOtpModal(false);
      setPhoneOtp(['', '', '', '', '']);
    }
  };

  const handleSave = () => {
    // Save all profile data to sessionStorage
    sessionStorage.setItem('patientProfile', JSON.stringify(form));
    
    // Update registration data with any changed basic info
    const existingRegistration = sessionStorage.getItem('patientRegistration');
    if (existingRegistration) {
      const regData = JSON.parse(existingRegistration);
      regData.firstName = form.firstName;
      regData.lastName = form.lastName;
      regData.mobile = form.mobileNumber;
      regData.email = form.email;
      regData.idNumber = form.idNumber;
      sessionStorage.setItem('patientRegistration', JSON.stringify(regData));
    }
    
    toast({
      title: "Profile Saved",
      description: "Your information has been saved successfully.",
    });
  };

  return (
    <div className="patient-profile">
      {/* Profile Image Section */}
      <div className="profile-image-section">
        <div className="image-upload-box">
          {profileImage ? (
            <img src={profileImage} alt="Profile" className="profile-preview" />
          ) : (
            <div className="upload-placeholder">
              <Upload size={24} />
            </div>
          )}
        </div>
        <div className="upload-info">
          <h3>Profile Image</h3>
          <div className="upload-actions">
            <label className="upload-btn">
              <input
                type="file"
                accept="image/jpeg,image/png,image/svg+xml"
                onChange={handleImageUpload}
                hidden
              />
              Upload New
            </label>
            {profileImage && (
              <button className="remove-btn" onClick={handleRemoveImage}>
                Remove
              </button>
            )}
          </div>
          <p className="upload-hint">Your image should be below 4 MB. Accepted formats: JPG, PNG, SVG.</p>
        </div>
      </div>

      {/* Information Section */}
      <div className="profile-section">
        <button className="section-header" onClick={() => toggleSection('information')}>
          <h3>Information</h3>
          {sections.information ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
        
        {sections.information && (
          <div className="section-content">
            <div className="form-grid">
              <div className="form-group">
                <label>First Name <span className="required">*</span></label>
                <input
                  type="text"
                  value={form.firstName}
                  onChange={(e) => handleInputChange('firstName', e.target.value)}
                  placeholder="Enter first name"
                />
              </div>
              <div className="form-group">
                <label>Last Name <span className="required">*</span></label>
                <input
                  type="text"
                  value={form.lastName}
                  onChange={(e) => handleInputChange('lastName', e.target.value)}
                  placeholder="Enter last name"
                />
              </div>
              <div className="form-group">
                <label>Date of Birth <span className="required">*</span></label>
                <input
                  type="date"
                  value={form.dateOfBirth}
                  onChange={(e) => handleInputChange('dateOfBirth', e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Mobile Number <span className="required">*</span></label>
                <div className="phone-input-group">
                  <input
                    type="tel"
                    value={form.mobileNumber}
                    onChange={(e) => handleInputChange('mobileNumber', e.target.value)}
                    placeholder="Enter mobile number"
                  />
                  {!isPhoneVerified ? (
                    <button 
                      className="verify-btn" 
                      onClick={handleVerifyPhone}
                      disabled={!form.mobileNumber}
                    >
                      Verify
                    </button>
                  ) : (
                    <span className="verified-badge">✓ Verified</span>
                  )}
                </div>
              </div>
              <div className="form-group">
                <label>Email Address <span className="required">*</span></label>
                <input
                  type="email"
                  value={form.email}
                  onChange={(e) => handleInputChange('email', e.target.value)}
                  placeholder="Enter email address"
                />
              </div>
              <div className="form-group">
                <label>Blood Group <span className="required">*</span></label>
                <select
                  value={form.bloodGroup}
                  onChange={(e) => handleInputChange('bloodGroup', e.target.value)}
                >
                  <option value="">Select blood group</option>
                  {bloodGroups.map(group => (
                    <option key={group} value={group}>{group}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>Gender <span className="required">*</span></label>
                <select
                  value={form.gender}
                  onChange={(e) => handleInputChange('gender', e.target.value)}
                >
                  <option value="">Select gender</option>
                  {genders.map(gender => (
                    <option key={gender} value={gender}>{gender}</option>
                  ))}
                </select>
              </div>
              <div className="form-group">
                <label>South African ID Number <span className="required">*</span></label>
                <input
                  type="text"
                  value={form.idNumber}
                  onChange={(e) => handleInputChange('idNumber', e.target.value)}
                  placeholder="Enter ID number"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Address Section */}
      <div className="profile-section">
        <button className="section-header" onClick={() => toggleSection('address')}>
          <h3>Address</h3>
          {sections.address ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
        
        {sections.address && (
          <div className="section-content">
            <div className="form-grid">
              <div className="form-group full-width">
                <label>Address <span className="required">*</span></label>
                <input
                  type="text"
                  value={form.address}
                  onChange={(e) => handleInputChange('address', e.target.value)}
                  placeholder="Enter your address"
                />
              </div>
              <div className="form-group">
                <label>City <span className="required">*</span></label>
                <input
                  type="text"
                  value={form.city}
                  onChange={(e) => handleInputChange('city', e.target.value)}
                  placeholder="Enter city"
                />
              </div>
              <div className="form-group">
                <label>State <span className="required">*</span></label>
                <input
                  type="text"
                  value={form.state}
                  onChange={(e) => handleInputChange('state', e.target.value)}
                  placeholder="Enter state"
                />
              </div>
              <div className="form-group">
                <label>Suburb <span className="required">*</span></label>
                <input
                  type="text"
                  value={form.suburb}
                  onChange={(e) => handleInputChange('suburb', e.target.value)}
                  placeholder="Enter suburb"
                />
              </div>
              <div className="form-group">
                <label>PostalCode <span className="required">*</span></label>
                <input
                  type="text"
                  value={form.postalCode}
                  onChange={(e) => handleInputChange('postalCode', e.target.value)}
                  placeholder="Enter postalCode"
                />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Medical Aid Information Section */}
      <div className="profile-section">
        <button className="section-header" onClick={() => toggleSection('medicalAid')}>
          <h3>Medical Aid Information</h3>
          {sections.medicalAid ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
        </button>
        
        {sections.medicalAid && (
          <div className="section-content">
            <div className="medical-aid-question">
              <p>Do you have Medical Aid?</p>
              <div className="medical-aid-options">
                <button
                  className={`option-btn ${form.hasMedicalAid === true ? 'active' : ''}`}
                  onClick={() => handleInputChange('hasMedicalAid', true)}
                >
                  Yes
                </button>
                <button
                  className={`option-btn ${form.hasMedicalAid === false ? 'active' : ''}`}
                  onClick={() => handleInputChange('hasMedicalAid', false)}
                >
                  No
                </button>
              </div>
            </div>

            {form.hasMedicalAid === true && (
              <div className="form-grid medical-aid-fields">
                <div className="form-group">
                  <label>Medical Aid Provider <span className="required">*</span></label>
                  <input
                    type="text"
                    value={form.medicalAidProvider}
                    onChange={(e) => handleInputChange('medicalAidProvider', e.target.value)}
                    placeholder="Enter medical aid provider"
                  />
                </div>
                <div className="form-group">
                  <label>Medical Aid Number <span className="required">*</span></label>
                  <input
                    type="text"
                    value={form.medicalAidNumber}
                    onChange={(e) => handleInputChange('medicalAidNumber', e.target.value)}
                    placeholder="Enter medical aid number"
                  />
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Form Actions */}
      <div className="form-actions">
        <button className="cancel-btn">Cancel</button>
        <button className="save-btn" onClick={handleSave}>Save Changes</button>
      </div>

      {/* Phone OTP Modal */}
      {showPhoneOtpModal && (
        <div className="modal-overlay">
          <div className="otp-modal">
            <button className="close-modal" onClick={() => setShowPhoneOtpModal(false)}>
              <X size={20} />
            </button>
            <div className="modal-icon">
              <Phone size={32} />
            </div>
            <h3>Verify Phone Number</h3>
            <p>We've sent a 5-digit OTP to <strong>{form.mobileNumber}</strong></p>
            
            <div className="otp-inputs">
              {phoneOtp.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  className="otp-input"
                />
              ))}
            </div>

            <button className="verify-otp-btn" onClick={handleVerifyOtp}>
              Verify OTP
            </button>

            <p className="resend-text">
              Didn't receive the code? <button className="resend-btn">Resend OTP</button>
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default PatientProfile;