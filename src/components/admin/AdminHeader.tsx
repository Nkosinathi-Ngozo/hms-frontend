import { Menu, Search, Bell, Moon } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { setAdminLoggedIn } from '@/data/adminData';
import '../../styles/components/Admin/admin-header.css';

interface AdminHeaderProps {
  onMenuClick?: () => void;
}

const AdminHeader = ({ onMenuClick }: AdminHeaderProps) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    setAdminLoggedIn(false);
    navigate('/admin');
  };

  return (
    <header className="admin-header">
      <div className="admin-header-left">
        <button className="admin-header-menu-btn" onClick={onMenuClick}>
          <Menu size={24} />
        </button>
      </div>

      <div className="admin-header-right">
        
        <button className="admin-header-icon-btn admin-notification-btn">
          <Bell size={20} />
          <span className="admin-notification-badge">3</span>
        </button>
        <button className="admin-header-avatar" onClick={handleLogout}>
          SJ
        </button>
      </div>
    </header>
  );
};

export default AdminHeader;
