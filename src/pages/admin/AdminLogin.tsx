import { useState,useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { setAdminLoggedIn, isAdminLoggedIn } from '@/data/adminData';
import { Mail, Lock, Eye, EyeOff } from 'lucide-react';
import logo from '../../assets/img/logo.png';
import '../../styles/pages/admin/admin-login.css';
import { useAuth } from '@/contexts/AuthContext';

const AdminLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const { adminLogin } = useAuth();
  // Redirect if already logged in
  useEffect(() => {
  if (isAdminLoggedIn()) {
    navigate('/admin/dashboard');
  }
}, [navigate]);


  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const res = await adminLogin(email, password)

    if(res.success){
      setAdminLoggedIn(true);
      navigate('/admin/dashboard');
    } else {
      setError('Invalid credentials.');
    }
  };

  return (
    <div className="admin-login-page">
      <div className="admin-login-container">
        <div className="admin-login-header">
          <img src={logo} alt="Medigen" className="admin-login-logo" />
          <h1 className="admin-login-title">MedicWay Admin</h1>
          <p className="admin-login-subtitle">Sign in to your admin account</p>
        </div>

        <form onSubmit={handleSubmit} className="admin-login-form">
          {error && <div className="admin-login-error">{error}</div>}

          <div className="admin-login-field">
            <label htmlFor="email">Email Address</label>
            <div className="admin-login-input-wrapper">
              <Mail size={20} className="admin-login-input-icon" />
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                required
              />
            </div>
          </div>

          <div className="admin-login-field">
            <label htmlFor="password">Password</label>
            <div className="admin-login-input-wrapper">
              <Lock size={20} className="admin-login-input-icon" />
              <input
                type={showPassword ? 'text' : 'password'}
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                className="admin-login-password-toggle"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>

          <div className="admin-login-options">
            <label className="admin-login-remember">
              <input type="checkbox" />
              <span>Remember me</span>
            </label>
            <a href="#" className="admin-login-forgot">Forgot password?</a>
          </div>

          <button type="submit" className="admin-login-btn">
            Sign In
          </button>

          
        </form>
      </div>
    </div>
  );
};

export default AdminLogin;
