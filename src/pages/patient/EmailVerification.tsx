import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Mail, ArrowLeft } from 'lucide-react';
import logo from '../../assets/img/logo.png';
import '../../styles/pages/email-verification.css';

interface EmailVerificationProps {
  email?: string;
}

const EmailVerification = ({ email = 'user@example.com' }: EmailVerificationProps) => {
  const navigate = useNavigate();
  const [otp, setOtp] = useState<string[]>(['', '', '', '', '']);
  const [timer, setTimer] = useState(60);
  const [canResend, setCanResend] = useState(false);
  const [error, setError] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    if (timer > 0) {
      const interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
      return () => clearInterval(interval);
    } else {
      setCanResend(true);
    }
  }, [timer]);

  const handleChange = (index: number, value: string) => {
    // Only allow digits
    if (value && !/^\d$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError('');

    // Auto-focus next input
    if (value && index < 4) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    // Handle backspace
    if (e.key === 'Backspace' && !otp[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').slice(0, 5);
    if (/^\d+$/.test(pastedData)) {
      const newOtp = [...otp];
      pastedData.split('').forEach((char, index) => {
        if (index < 5) newOtp[index] = char;
      });
      setOtp(newOtp);
      inputRefs.current[Math.min(pastedData.length, 4)]?.focus();
    }
  };

  const handleVerify = async () => {
    const otpValue = otp.join('');
    if (otpValue.length !== 5) {
      setError('Please enter the complete 5-digit code');
      return;
    }

    setIsVerifying(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // For demo purposes, accept any 5-digit code
    setIsVerifying(false);
    navigate('/patient/dashboard');
  };

  const handleResend = () => {
    if (!canResend) return;
    setTimer(60);
    setCanResend(false);
    setOtp(['', '', '', '', '']);
    setError('');
    // Here you would call API to resend OTP
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="email-verification-page">
      <div className="verification-container">
        <button className="back-btn" onClick={() => navigate('/auth')}>
          <ArrowLeft size={20} />
          Back
        </button>

        <div className="verification-content">
          
          <div className="logo-wrapper">
           
             <img src={logo} alt="MedicWay Logo" className="verification-logo" />
          </div>

          <h1>Verify Your Email</h1>
          <p className="verification-description">
            We've sent a 5-digit verification code to<br />
            <strong>{email}</strong>
          </p>

          <div className="otp-container" onPaste={handlePaste}>
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                className={`otp-input ${error ? 'error' : ''} ${digit ? 'filled' : ''}`}
                autoFocus={index === 0}
              />
            ))}
          </div>

          {error && <p className="error-message">{error}</p>}

          <button 
            className={`verify-btn ${isVerifying ? 'loading' : ''}`}
            onClick={handleVerify}
            disabled={isVerifying}
          >
            {isVerifying ? (
              <span className="loading-spinner"></span>
            ) : (
              'Verify Email'
            )}
          </button>

          <div className="resend-section">
            {canResend ? (
              <button className="resend-btn" onClick={handleResend}>
                Resend Code
              </button>
            ) : (
              <p className="timer-text">
                Resend code in <span className="timer">{formatTime(timer)}</span>
              </p>
            )}
          </div>

          <p className="help-text">
            Didn't receive the email? Check your spam folder or{' '}
            <button className="link-btn" onClick={handleResend}>
              try another email
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default EmailVerification;