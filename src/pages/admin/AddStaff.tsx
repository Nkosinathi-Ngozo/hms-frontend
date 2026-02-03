import { useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Upload, User, Mail, Key, UserPlus } from 'lucide-react';
import { getStaff, saveStaff, createUser} from '@/data/adminData';
import type { Staff } from '@/data/adminData';
import '../../styles/pages/admin/add-staff.css';

type TabType = 'personal' | 'professional' | 'employment' | 'access';

const AddStaff = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabType>('personal');
  const fileInputRef = useRef<HTMLInputElement>(null);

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
    profilePhoto: '',
    // Professional
    department: '',
    role: '' as Staff['role'] | '',
    jobTitle: '',
    // Employment
    employeeId: '',
    joinedDate: '',
    // Access & Roles
    username: '',
    accessEmail: '',
    tempPassword: '',
    confirmPassword: '',
    systemRole: 'Staff' as Staff['role'],
    permissions: {
      patients: { view: false, add: false, edit: false, delete: false },
      appointments: { view: false, add: false, edit: false, delete: false },
      prescriptions: { view: false, add: false, edit: false, delete: false },
      billing: { view: false, add: false, edit: false, delete: false },
    },
    accountSettings: {
      forcePasswordChange: true,
      twoFactorEnabled: false,
      accountActive: true,
    },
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

  const handlePermissionChange = (module: keyof typeof formData.permissions, action: 'view' | 'add' | 'edit' | 'delete') => {
    setFormData(prev => ({
      ...prev,
      permissions: {
        ...prev.permissions,
        [module]: {
          ...prev.permissions[module],
          [action]: !prev.permissions[module][action],
        },
      },
    }));
  };

  const handleAccountSettingChange = (key: keyof typeof formData.accountSettings) => {
    setFormData(prev => ({
      ...prev,
      accountSettings: {
        ...prev.accountSettings,
        [key]: !prev.accountSettings[key],
      },
    }));
  };

  const applyRoleDefaults = () => {
    const roleDefaults: Record<Staff['role'], typeof formData.permissions> = {
      Administrator: {
        patients: { view: true, add: true, edit: true, delete: true },
        appointments: { view: true, add: true, edit: true, delete: true },
        prescriptions: { view: true, add: true, edit: true, delete: true },
        billing: { view: true, add: true, edit: true, delete: true },
      },
      Manager: {
        patients: { view: true, add: true, edit: true, delete: false },
        appointments: { view: true, add: true, edit: true, delete: true },
        prescriptions: { view: true, add: false, edit: false, delete: false },
        billing: { view: true, add: true, edit: true, delete: false },
      },
      Doctor: {
        patients: { view: true, add: true, edit: true, delete: false },
        appointments: { view: true, add: true, edit: true, delete: false },
        prescriptions: { view: true, add: true, edit: true, delete: false },
        billing: { view: true, add: false, edit: false, delete: false },
      },
      Nurse: {
        patients: { view: true, add: false, edit: true, delete: false },
        appointments: { view: true, add: true, edit: true, delete: false },
        prescriptions: { view: true, add: false, edit: false, delete: false },
        billing: { view: false, add: false, edit: false, delete: false },
      },
      Receptionist: {
        patients: { view: true, add: true, edit: true, delete: false },
        appointments: { view: true, add: true, edit: true, delete: true },
        prescriptions: { view: false, add: false, edit: false, delete: false },
        billing: { view: true, add: true, edit: false, delete: false },
      },
      Staff: {
        patients: { view: true, add: false, edit: false, delete: false },
        appointments: { view: true, add: false, edit: false, delete: false },
        prescriptions: { view: false, add: false, edit: false, delete: false },
        billing: { view: false, add: false, edit: false, delete: false },
      },
    };

    setFormData(prev => ({
      ...prev,
      permissions: roleDefaults[prev.systemRole],
    }));
  };

  const handleSave = () => {
    if (formData.tempPassword !== formData.confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    const staffList = getStaff();
    const newStaff: Staff = {
      id: Date.now().toString(),
      firstName: formData.firstName,
      lastName: formData.lastName,
      dateOfBirth: formData.dateOfBirth,
      gender: formData.gender,
      address: formData.address,
      city: formData.city,
      state: formData.state,
      zipCode: formData.zipCode,
      email: formData.email,
      phone: formData.phone,
      profilePhoto: formData.profilePhoto,
      department: formData.department,
      role: formData.systemRole,
      jobTitle: formData.jobTitle,
      employeeId: formData.employeeId,
      joinedDate: formData.joinedDate,
      username: formData.username,
      tempPassword: formData.tempPassword,
      requirePasswordChange: formData.accountSettings.forcePasswordChange,
      status: formData.accountSettings.accountActive ? 'Active' : 'Inactive',
      permissions: formData.permissions,
      accountSettings: formData.accountSettings,
    };
    
    saveStaff([...staffList, newStaff]);
    
    // Create user account for staff login
    if (formData.username && formData.tempPassword) {
      createUser({
        username: formData.username,
        email: formData.accessEmail || formData.email,
        password: formData.tempPassword,
        role: 'staff',
        requirePasswordChange: formData.accountSettings.forcePasswordChange,
        linkedId: newStaff.id,
      });
    }
    
    navigate('/admin/staff');
  };

  const tabs = [
    { id: 'personal', label: 'Personal Info' },
    { id: 'professional', label: 'Professional' },
    { id: 'employment', label: 'Employment' },
    { id: 'access', label: 'Access & Roles' },
  ];

  const roles: { value: Staff['role']; label: string; desc: string }[] = [
    { value: 'Administrator', label: 'Administrator', desc: 'Full access to all system features and settings' },
    { value: 'Manager', label: 'Manager', desc: 'Access to manage staff, schedules, and reports' },
    { value: 'Doctor', label: 'Doctor', desc: 'Access to patient records, appointments, and prescriptions' },
    { value: 'Nurse', label: 'Nurse', desc: 'Access to patient care, vitals, and treatment plans' },
    { value: 'Receptionist', label: 'Receptionist', desc: 'Access to appointments, patient registration, and billing' },
    { value: 'Staff', label: 'Staff', desc: 'Basic access to assigned modules only' },
  ];

  return (
    <div className="add-staff-page">
      <div className="add-staff-header">
        <button className="back-btn" onClick={() => navigate('/admin/staff')}>
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1>Add Staff</h1>
          <p>Add a new staff member to your clinic.</p>
        </div>
      </div>

      <div className="add-staff-tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`add-staff-tab ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id as TabType)}
          >
            {tab.label}
          </button>
        ))}
      </div>

      <div className="add-staff-form-card">
        {activeTab === 'personal' && (
          <div className="add-staff-section">
            <h2>Personal Information</h2>
            <p className="section-subtitle">Enter the staff member's personal details.</p>

            <div className="form-grid">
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
                <label>Last Name</label>
                <input
                  type="text"
                  name="lastName"
                  value={formData.lastName}
                  onChange={handleInputChange}
                  placeholder="Enter last name"
                />
              </div>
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
                <label>Province</label>
                <input
                  type="text"
                  name="state"
                  value={formData.state}
                  onChange={handleInputChange}
                  placeholder="Enter Province"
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
          <div className="add-staff-section">
            <h2>Professional Details</h2>
            <p className="section-subtitle">Enter the staff member's professional information.</p>

            <div className="form-grid">
              <div className="form-field">
                <label>Department</label>
                <select name="department" value={formData.department} onChange={handleInputChange}>
                  <option value="">Select department</option>
                  <option value="Medical">Medical</option>
                  <option value="Nursing">Nursing</option>
                  <option value="Administration">Administration</option>
                  <option value="Laboratory">Laboratory</option>
                  <option value="Pharmacy">Pharmacy</option>
                  <option value="Radiology">Radiology</option>
                  <option value="Therapy">Therapy</option>
                  <option value="Support">Support</option>
                </select>
              </div>
              <div className="form-field">
                <label>Job Title</label>
                <input
                  type="text"
                  name="jobTitle"
                  value={formData.jobTitle}
                  onChange={handleInputChange}
                  placeholder="Enter job title"
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'employment' && (
          <div className="add-staff-section">
            <h2>Employment Details</h2>
            <p className="section-subtitle">Enter employment information.</p>

            <div className="form-grid">
              <div className="form-field">
                <label>Employee ID</label>
                <input
                  type="text"
                  name="employeeId"
                  value={formData.employeeId}
                  onChange={handleInputChange}
                  placeholder="Enter employee ID"
                />
              </div>
              <div className="form-field">
                <label>Joined Date</label>
                <input
                  type="date"
                  name="joinedDate"
                  value={formData.joinedDate}
                  onChange={handleInputChange}
                />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'access' && (
          <div className="add-staff-section">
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

            <div className="form-divider" />

            <h3>System Role</h3>

            <div className="role-grid">
              {roles.map((role) => (
                <label 
                  key={role.value} 
                  className={`role-option ${formData.systemRole === role.value ? 'selected' : ''}`}
                >
                  <input
                    type="radio"
                    name="systemRole"
                    value={role.value}
                    checked={formData.systemRole === role.value}
                    onChange={(e) => setFormData(prev => ({ ...prev, systemRole: e.target.value as Staff['role'] }))}
                  />
                  <div className="role-content">
                    <span className="role-label">{role.label}</span>
                    <span className="role-desc">{role.desc}</span>
                  </div>
                </label>
              ))}
            </div>

            <div className="form-divider" />

            <div className="module-permissions-header">
              <h3>Module Permissions</h3>
              <button type="button" className="use-role-default-btn" onClick={applyRoleDefaults}>
                Use Role Default
              </button>
            </div>

            <div className="permissions-table">
              {(['patients', 'appointments', 'prescriptions', 'billing'] as const).map((module) => (
                <div key={module} className="permission-row">
                  <span className="permission-module">{module.charAt(0).toUpperCase() + module.slice(1)}</span>
                  <label className="permission-checkbox">
                    <input
                      type="checkbox"
                      checked={formData.permissions[module].view}
                      onChange={() => handlePermissionChange(module, 'view')}
                    />
                    <span>View</span>
                  </label>
                  <label className="permission-checkbox">
                    <input
                      type="checkbox"
                      checked={formData.permissions[module].add}
                      onChange={() => handlePermissionChange(module, 'add')}
                    />
                    <span>Add</span>
                  </label>
                  <label className="permission-checkbox">
                    <input
                      type="checkbox"
                      checked={formData.permissions[module].edit}
                      onChange={() => handlePermissionChange(module, 'edit')}
                    />
                    <span>Edit</span>
                  </label>
                  <label className="permission-checkbox">
                    <input
                      type="checkbox"
                      checked={formData.permissions[module].delete}
                      onChange={() => handlePermissionChange(module, 'delete')}
                    />
                    <span>Delete</span>
                  </label>
                </div>
              ))}
            </div>

            <div className="form-divider" />

            <h3>Account Settings</h3>

            <div className="account-settings-list">
              <label className="account-setting-item">
                <input
                  type="checkbox"
                  checked={formData.accountSettings.forcePasswordChange}
                  onChange={() => handleAccountSettingChange('forcePasswordChange')}
                />
                <span>Force password change on first login</span>
              </label>
              <label className="account-setting-item">
                <input
                  type="checkbox"
                  checked={formData.accountSettings.twoFactorEnabled}
                  onChange={() => handleAccountSettingChange('twoFactorEnabled')}
                />
                <span>Enable two-factor authentication</span>
              </label>
              <label className="account-setting-item">
                <input
                  type="checkbox"
                  checked={formData.accountSettings.accountActive}
                  onChange={() => handleAccountSettingChange('accountActive')}
                />
                <span>Account active</span>
              </label>
            </div>
          </div>
        )}

        <div className="form-actions">
          {activeTab !== 'personal' && (
            <button 
              className="prev-btn" 
              onClick={() => {
                const tabIndex = tabs.findIndex(t => t.id === activeTab);
                if (tabIndex > 0) {
                  setActiveTab(tabs[tabIndex - 1].id as TabType);
                }
              }}
            >
              Previous
            </button>
          )}
          <div className="form-actions-right">
            <button className="cancel-btn" onClick={() => navigate('/admin/staff')}>
              Cancel
            </button>
            {activeTab === 'access' ? (
              <button className="save-btn" onClick={handleSave}>
                <UserPlus size={18} />
                Create Staff Account
              </button>
            ) : (
              <button 
                className="next-btn"
                onClick={() => {
                  const tabIndex = tabs.findIndex(t => t.id === activeTab);
                  if (tabIndex < tabs.length - 1) {
                    setActiveTab(tabs[tabIndex + 1].id as TabType);
                  }
                }}
              >
                Next
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddStaff;
