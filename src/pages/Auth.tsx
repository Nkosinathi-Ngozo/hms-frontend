import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  User, 
  Phone, 
  Stethoscope, 
  UserRound,
  Activity,
  Inbox,
  CreditCard,
  FileText
} from 'lucide-react';
import logo from '../assets/img/logo.png';
import authBg from '../assets/img/banner/login_bg.jpg';
import '../styles/pages/auth.css';
import logger from '../utils/logger';
import { useData } from '@/contexts/AppDataProvider';
import * as Models from "@/contexts/Entities";
import { useAuth } from '@/contexts/AuthContext';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogOverlay
} from "@/components/ui/dialog";
import { updateUserPassword, validateUserLogin } from "@/data/adminData";



type AuthMode = 'login' | 'register';
type UserType = 'patient' | 'doctor';
type IdType = 'id' | 'passport' | null;
type RegisterStep = 'id-selection' | 'form';

const Auth = () => {
  const navigate = useNavigate();
  const [mode, setMode] = useState<AuthMode>('login');
  const [userType, setUserType] = useState<UserType>('patient');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [registerStep, setRegisterStep] = useState<RegisterStep>('id-selection');
  const [idType, setIdType] = useState<IdType>(null);
  const { publicRegisterPatient } = useData();
  const { login } = useAuth()
  const [showPasswordChangeModal, setShowPasswordChangeModal] = useState(false);
    const [loggedInUser, setLoggedInUser] = useState<{
    id: string;
    username: string;
    role: string;
    } | null>(null);

    const [newPassword, setNewPassword] = useState("");
    const [confirmNewPassword, setConfirmNewPassword] = useState("");
    const [passwordChangeError, setPasswordChangeError] = useState("");

    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmNewPassword, setShowConfirmNewPassword] = useState(false);

  
  // Form states
  const [loginForm, setLoginForm] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  
  const [registerForm, setRegisterForm] = useState({
    firstName: '',
    lastName: '',
    mobile: '',
    email: '',
    password: '',
    confirmPassword: '',
    idNumber: ''
  });

  const handleModeSwitch = (newMode: AuthMode) => {
    if (newMode === mode) return;
    setIsTransitioning(true);
    setTimeout(() => {
      setMode(newMode);
      setRegisterStep('id-selection');
      setIdType(null);
      setIsTransitioning(false);
    }, 300);
  };

  const handleIdTypeSelect = (type: IdType) => {
    setIdType(type);
    setRegisterStep('form');
  };

  const handleLogin = async (e: React.FormEvent) => {
  e.preventDefault();

  // 1️First check admin-created users (localStorage)
  const adminUser = validateUserLogin(
    loginForm.email,
    loginForm.password
  );

  if (adminUser) {
    if (adminUser.requirePasswordChange) {
      setLoggedInUser({
        id: adminUser.id,
        username: adminUser.username,
        role: adminUser.role
      });
      setShowPasswordChangeModal(true);
      return;
    }

    navigate(adminUser.role === "doctor"
      ? "/doctor/dashboard"
      : "/patient/dashboard"
    );
    return;
  }

  //Otherwise normal auth flow
  const res = await login(loginForm.email, loginForm.password);

  if (res.success) {
    navigate("/patient/dashboard");
  }
};

//password update handler
const handlePasswordChange = (e: React.FormEvent) => {
  e.preventDefault();
  setPasswordChangeError("");

  if (newPassword.length < 8) {
    setPasswordChangeError("Password must be at least 8 characters long.");
    return;
  }

  if (newPassword !== confirmNewPassword) {
    setPasswordChangeError("Passwords do not match.");
    return;
  }

  if (loggedInUser) {
    updateUserPassword(loggedInUser.id, newPassword);

    setShowPasswordChangeModal(false);
    setNewPassword("");
    setConfirmNewPassword("");

    navigate(
      loggedInUser.role === "doctor"
        ? "/doctor/dashboard"
        : "/patient/dashboard"
    );
  }
};




  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    if (registerForm.password !== registerForm.confirmPassword) {
      alert('Passwords do not match');
      return;
    }
    // Store registration data in sessionStorage
    sessionStorage.setItem('patientRegistration', JSON.stringify({
      firstName: registerForm.firstName,
      lastName: registerForm.lastName,
      mobile: registerForm.mobile,
      email: registerForm.email,
      idNumber: registerForm.idNumber,
      idType: idType
    }));

    const newPatient: Models.IPatientCreate = {
      firstName: registerForm.firstName,
      lastName: registerForm.lastName,
      email: registerForm.email,
      mobileNumber: registerForm.mobile,
      password: registerForm.password,
      idNumber: registerForm.idNumber
    }

    await publicRegisterPatient(newPatient)
    logger.info('Register attempt', { userType, email: registerForm.email, idType }, 'Auth');
    // Navigate to email verification
    navigate('/patient/verify-email');
  };

  return (
    <div className="auth-page">
      {/* Left Side - Background */}
      <div className="auth-left">
        <div className="auth-bg-overlay"></div>
        <img src={authBg} alt="" className="auth-bg-image" />
        
        {/* Floating Icons */}
        <div className="floating-icon icon-1">
          <Stethoscope size={24} />
        </div>
        <div className="floating-icon icon-2">
          <Activity size={24} />
        </div>
        <div className="floating-icon icon-3">
          <Inbox size={24} />
        </div>
        
        <div className="auth-left-content">
          <h1 className="auth-tagline">
            Your Health,
            <span className="text-accent">Our Priority</span>
          </h1>
          <p className="auth-subtitle">Welcome to MedicWay</p>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="auth-right">
        <div className={`auth-form-container ${isTransitioning ? 'transitioning' : ''}`}>
          {/* Logo */}
          <Link to="/" className="auth-logo">
            <img src={logo} alt="MedicWay Logo" />
          </Link>

          {mode === 'login' ? (
            /* Login Form */
            <div className="auth-form-wrapper animate-fade-in">
              <h2 className="auth-title">Welcome Back!</h2>
              <p className="auth-description">Please login to your account</p>

              <form onSubmit={handleLogin} className="auth-form">
                <div className="input-group">
                  <Mail className="input-icon" size={20} />
                  <input
                    type="email"
                    placeholder="Email Address"
                    value={loginForm.email}
                    onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                    required
                  />
                </div>

                <div className="input-group">
                  <Lock className="input-icon" size={20} />
                  <input
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password"
                    value={loginForm.password}
                    onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                    required
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                  </button>
                </div>

                <div className="form-options">
                  <label className="checkbox-label">
                    <input
                      type="checkbox"
                      checked={loginForm.rememberMe}
                      onChange={(e) => setLoginForm({ ...loginForm, rememberMe: e.target.checked })}
                    />
                    <span className="checkmark"></span>
                    Remember Me
                  </label>
                  <button type="button" className="forgot-link">Forgot Password?</button>
                </div>

                <button type="submit" className="auth-submit-btn">
                  Sign In
                </button>
              </form>

              <p className="auth-switch">
                Don't have an account?{' '}
                <button type="button" onClick={() => handleModeSwitch('register')}>
                  Sign Up
                </button>
              </p>

              <div className="social-divider">
                <span>Or</span>
              </div>

              <div className="social-buttons">
                <button type="button" className="social-btn google">
                  <svg viewBox="0 0 24 24" width="20" height="20">
                    <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                    <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                    <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                    <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                  </svg>
                  Login with Google
                </button>
                <button type="button" className="social-btn facebook">
                  <svg viewBox="0 0 24 24" width="20" height="20" fill="#1877F2">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  Login with Facebook
                </button>
              </div>
            </div>
          ) : (
            /* Register Flow */
            <div className="auth-form-wrapper animate-fade-in">
              {registerStep === 'id-selection' && userType === 'patient' ? (
                /* ID Type Selection */
                <>
                  <h2 className="auth-title">Patient Registration</h2>
                  <p className="auth-description">Please select your identification type to continue</p>

                  <div className="id-type-selection">
                    <button
                      type="button"
                      className="id-type-btn"
                      onClick={() => handleIdTypeSelect('id')}
                    >
                      <div className="id-type-icon">
                        <CreditCard size={32} />
                      </div>
                      <span className="id-type-label">South African ID</span>
                    </button>
                    <button
                      type="button"
                      className="id-type-btn"
                      onClick={() => handleIdTypeSelect('passport')}
                    >
                      <div className="id-type-icon passport">
                        <FileText size={32} />
                      </div>
                      <span className="id-type-label">Passport</span>
                    </button>
                  </div>

                  <p className="auth-switch">
                    Already have an account?{' '}
                    <button type="button" onClick={() => handleModeSwitch('login')}>
                      Sign In
                    </button>
                  </p>
                </>
              ) : (
                /* Registration Form */
                <>
                  <h2 className="auth-title">
                    {userType === 'patient' ? 'Patient' : 'Doctor'} Registration
                  </h2>
                  <p className="auth-description">Create your account to get started</p>

                  {/* User Type Toggle */}
                  <div className="user-type-toggle">
                    <button
                      type="button"
                      className={`type-btn ${userType === 'patient' ? 'active' : ''}`}
                      onClick={() => {
                        setUserType('patient');
                        setRegisterStep('id-selection');
                      }}
                    >
                      <UserRound size={18} />
                      Patient
                    </button>
                    <button
                      type="button"
                      className={`type-btn ${userType === 'doctor' ? 'active' : ''}`}
                      onClick={() => setUserType('doctor')}
                    >
                      <Stethoscope size={18} />
                      Doctor
                    </button>
                  </div>

                  <form onSubmit={handleRegister} className="auth-form">
                    <div className="input-row">
                      <div className="input-group">
                        <User className="input-icon" size={20} />
                        <input
                          type="text"
                          placeholder="First Name"
                          value={registerForm.firstName}
                          onChange={(e) => setRegisterForm({ ...registerForm, firstName: e.target.value })}
                          required
                        />
                      </div>
                      <div className="input-group">
                        <User className="input-icon" size={20} />
                        <input
                          type="text"
                          placeholder="Last Name"
                          value={registerForm.lastName}
                          onChange={(e) => setRegisterForm({ ...registerForm, lastName: e.target.value })}
                          required
                        />
                      </div>
                    </div>

                    {/* ID/Passport Number Field */}
                    {userType === 'patient' && (
                      <div className="input-group">
                        {idType === 'id' ? <CreditCard className="input-icon" size={20} /> : <FileText className="input-icon" size={20} />}
                        <input
                          type="text"
                          placeholder={idType === 'id' ? 'SA ID Number' : 'Passport Number'}
                          value={registerForm.idNumber}
                          onChange={(e) => setRegisterForm({ ...registerForm, idNumber: e.target.value })}
                          required
                        />
                      </div>
                    )}

                    <div className="input-group">
                      <Phone className="input-icon" size={20} />
                      <input
                        type="tel"
                        placeholder="Mobile Number"
                        value={registerForm.mobile}
                        onChange={(e) => setRegisterForm({ ...registerForm, mobile: e.target.value })}
                        required
                      />
                    </div>

                    <div className="input-group">
                      <Mail className="input-icon" size={20} />
                      <input
                        type="email"
                        placeholder="Email Address"
                        value={registerForm.email}
                        onChange={(e) => setRegisterForm({ ...registerForm, email: e.target.value })}
                        required
                      />
                    </div>

                    <div className="input-group">
                      <Lock className="input-icon" size={20} />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        placeholder="Password"
                        value={registerForm.password}
                        onChange={(e) => setRegisterForm({ ...registerForm, password: e.target.value })}
                        required
                      />
                      <button
                        type="button"
                        className="password-toggle"
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    </div>

                    <div className="input-group">
                      <Lock className="input-icon" size={20} />
                      <input
                        type={showConfirmPassword ? 'text' : 'password'}
                        placeholder="Confirm Password"
                        value={registerForm.confirmPassword}
                        onChange={(e) => setRegisterForm({ ...registerForm, confirmPassword: e.target.value })}
                        required
                      />
                      <button
                        type="button"
                        className="password-toggle"
                        onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      >
                        {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                      </button>
                    </div>

                    <button type="submit" className="auth-submit-btn">
                      Create Account
                    </button>
                  </form>

                  <p className="auth-switch">
                    Already have an account?{' '}
                    <button type="button" onClick={() => handleModeSwitch('login')}>
                      Sign In
                    </button>
                  </p>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    
    <Dialog open={showPasswordChangeModal} onOpenChange={setShowPasswordChangeModal}>
        <DialogOverlay className="dialog-overlay" />
        <DialogContent className="password-change-modal">
            <DialogHeader>
            <div className="modal-icon">
                <Lock size={48} />
            </div>
            <DialogTitle>Change Your Password</DialogTitle>
            <DialogDescription>
                Welcome, {loggedInUser?.username}!  
                Please change your temporary password to continue.
            </DialogDescription>
            </DialogHeader>

            <form onSubmit={handlePasswordChange} className="password-change-form">
            {passwordChangeError && (
                <div className="login-error">{passwordChangeError}</div>
            )}

            <div className="input-group">
                <Lock className="input-icon" size={18} />
                <input
                type={showNewPassword ? "text" : "password"}
                placeholder="New Password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                required
                />
                <button
                type="button"
                className="password-toggle"
                onClick={() => setShowNewPassword(!showNewPassword)}
                >
                {showNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
            </div>

            <div className="input-group">
                <Lock className="input-icon" size={18} />
                <input
                type={showConfirmNewPassword ? "text" : "password"}
                placeholder="Confirm New Password"
                value={confirmNewPassword}
                onChange={(e) => setConfirmNewPassword(e.target.value)}
                required
                />
                <button
                type="button"
                className="password-toggle"
                onClick={() =>
                    setShowConfirmNewPassword(!showConfirmNewPassword)
                }
                >
                {showConfirmNewPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
            </div>

            <button type="submit" className="auth-submit-btn">
                Update Password
            </button>
            </form>
        </DialogContent>
        </Dialog>


    </div>
  );
};

export default Auth;