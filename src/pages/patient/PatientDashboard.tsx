import { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Calendar, 
  Heart, 
  Users, 
  FileText, 
  CreditCard, 
  FileSpreadsheet, 
  MessageSquare, 
  Settings, 
  Stethoscope, 
  Key, 
  LogOut,
  Bell,
  Search,
  ChevronRight,
  Clock,
  MessageCircle,
  Video,
  TrendingUp,
  TrendingDown,
  Thermometer,
  Droplet,
  Activity,
  Scale,
  Menu,
  X
} from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import PatientProfile from './PatientProfile';
import logo from '../../assets/img/logo.png';
import '../../styles/pages/patient/patient-dashboard.css';
import PatientAppointments from './PatientAppointments';
import ChangePassword from './ChangePassword';

type ActiveTab = 
  | 'dashboard' 
  | 'appointments' 
  | 'favourites' 
  | 'dependants' 
  | 'records' 
  | 'accounts' 
  | 'invoices' 
  | 'messages' 
  | 'profile' 
  | 'medical' 
  | 'password';

interface NavItem {
  id: ActiveTab;
  label: string;
  icon: React.ReactNode;
  badge?: number;
}

const tabLabels: Record<ActiveTab, string> = {
  dashboard: 'Patient Dashboard',
  appointments: 'My Appointments',
  favourites: 'Favourites',
  dependants: 'Dependants',
  records: 'Add Medical Records',
  accounts: 'Accounts',
  invoices: 'Invoices',
  messages: 'Messages',
  profile: 'Profile Settings',
  medical: 'Medical Details',
  password: 'Change Password'
};

// Helper function to calculate age from date of birth
const calculateAge = (dateOfBirth: string): string => {
  if (!dateOfBirth) return '';
  
  const dob = new Date(dateOfBirth);
  const today = new Date();
  
  let years = today.getFullYear() - dob.getFullYear();
  let months = today.getMonth() - dob.getMonth();
  
  if (months < 0) {
    years--;
    months += 12;
  }
  
  if (today.getDate() < dob.getDate()) {
    months--;
    if (months < 0) {
      years--;
      months += 12;
    }
  }
  
  const monthStr = months.toString().padStart(2, '0');
  return `${years} years ${monthStr} Months`;
};

const PatientDashboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<ActiveTab>('profile'); // Default to profile for first-time users
  const [profileImage, setProfileImage] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [patientInfo, setPatientInfo] = useState({
    name: 'John Doe',
    patientId: 'PT-2024-001',
    gender: '',
    age: ''
  });

  // Load registration data and profile data
  useEffect(() => {
    const storedData = sessionStorage.getItem('patientRegistration');
    const storedProfile = sessionStorage.getItem('patientProfile');
    
    let name = 'John Doe';
    let gender = '';
    let age = '';
    
    if (storedData) {
      const data = JSON.parse(storedData);
      name = `${data.firstName} ${data.lastName}`;
    }
    
    if (storedProfile) {
      const profile = JSON.parse(storedProfile);
      gender = profile.gender || '';
      if (profile.dateOfBirth) {
        age = calculateAge(profile.dateOfBirth);
      }
    }
    
    setPatientInfo(prev => ({
      ...prev,
      name,
      gender,
      age
    }));
    
    const storedImage = sessionStorage.getItem('patientProfileImage');
    if (storedImage) {
      setProfileImage(storedImage);
    }
  }, [activeTab]); // Re-run when tab changes to pick up profile updates

  const handleProfileImageUpdate = (image: string | null) => {
    setProfileImage(image);
    if (image) {
      sessionStorage.setItem('patientProfileImage', image);
    } else {
      sessionStorage.removeItem('patientProfileImage');
    }
  };

  const navItems: NavItem[] = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { id: 'appointments', label: 'My Appointments', icon: <Calendar size={18} /> },
   { id: 'records', label: 'Add Medical Records', icon: <FileText size={18} /> },
    { id: 'accounts', label: 'Accounts', icon: <CreditCard size={18} /> },
    { id: 'invoices', label: 'Invoices', icon: <FileSpreadsheet size={18} /> },  
    { id: 'medical', label: 'Medical Details', icon: <Stethoscope size={18} /> },
    { id: 'profile', label: 'Profile Settings', icon: <Settings size={18} /> },
    { id: 'password', label: 'Change Password', icon: <Key size={18} /> },
  ];

  const handleLogout = () => {
    navigate('/');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return <PatientProfile onImageUpdate={handleProfileImageUpdate} />;
      case 'appointments':
        return <PatientAppointments />;
      case 'password':
        return <ChangePassword />;
      default:
        return (
          <div className="coming-soon">
            <h2>{navItems.find(item => item.id === activeTab)?.label}</h2>
            <p>This section is yet to be implemented.</p>
          </div>
        );
    }
  };

  const handleNavClick = (id: ActiveTab) => {
    setActiveTab(id);
    setSidebarOpen(false);
  };

  return (
    <div className="patient-dashboard">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div className="sidebar-overlay" onClick={() => setSidebarOpen(false)} />
      )}

      {/* Header */}
      <header className="dashboard-header">
        <div className="header-top">
          <button 
            className="mobile-menu-toggle"
            onClick={() => setSidebarOpen(!sidebarOpen)}
            aria-label="Toggle menu"
          >
            {sidebarOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          <Link to="/" className="dashboard-logo">
            <img src={logo} alt="MedicWay Logo" />
          </Link>
          <div className="header-right">
            <div className="search-box">
              <Search size={18} />
              <input type="text" placeholder="Search..." />
            </div>
            <button className="notification-btn">
              <Bell size={20} />
              <span className="badge">3</span>
            </button>
          </div>
        </div>
        <div className="header-title-section">
          <h1>{tabLabels[activeTab]}</h1>
          <div className="breadcrumb">
            <Link to="/">Home</Link>
            <span>/</span>
            <span className="current">{tabLabels[activeTab]}</span>
          </div>
        </div>
      </header>

      <div className="dashboard-body">
        {/* Sidebar */}
        <aside className={`dashboard-sidebar ${sidebarOpen ? 'open' : ''}`}>
          {/* Close button for mobile */}
          <button 
            className="sidebar-close-btn"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close menu"
          >
            <X size={24} />
          </button>

          {/* Profile Card */}
          <div className="profile-card">
            <div className="profile-avatar">
              {profileImage ? (
                <img src={profileImage} alt="Profile" className="avatar-image" />
              ) : (
                <div className="avatar-placeholder">
                  <span>300 x 300</span>
                </div>
              )}
              <div className="online-indicator"></div>
            </div>
            <div className="profile-info">
              <p className="patient-id">Patient ID: {patientInfo.patientId}</p>
              {(patientInfo.gender || patientInfo.age) && (
                <p className="patient-details">
                  {patientInfo.gender}{patientInfo.gender && patientInfo.age && ' • '}{patientInfo.age}
                </p>
              )}
            </div>
          </div>

          {/* Navigation */}
          <nav className="dashboard-nav">
            {navItems.map((item) => (
              <button
                key={item.id}
                className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                {item.icon}
                <span>{item.label}</span>
                {item.badge && <span className="nav-badge">{item.badge}</span>}
              </button>
            ))}
            <button className="nav-item logout" onClick={handleLogout}>
              <LogOut size={18} />
              <span>Logout</span>
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="dashboard-content">
          {renderContent()}
        </main>
      </div>
    </div>
  );
};



export default PatientDashboard;