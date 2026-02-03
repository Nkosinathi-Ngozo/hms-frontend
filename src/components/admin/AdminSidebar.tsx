import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Stethoscope, 
  Users, 
  UserCog,
  ChevronDown,
  ChevronRight
} from 'lucide-react';
import logo from '../../assets/img/logo.png';
import '../../styles/components/Admin/admin-sidebar.css';

interface MenuItem {
  title: string;
  icon: React.ReactNode;
  path?: string;
  children?: { title: string; path: string }[];
}

const menuItems: MenuItem[] = [
  {
    title: 'Dashboard',
    icon: <LayoutDashboard size={20} />,
    path: '/admin/dashboard',
  },
  {
    title: 'Doctors',
    icon: <Stethoscope size={20} />,
    children: [
      { title: 'Doctors List', path: '/admin/doctors' },
      { title: 'Add Doctor', path: '/admin/doctors/add' },
      { title: 'Doctor Schedule', path: '/admin/doctors/schedule' },
      { title: 'Specializations', path: '/admin/doctors/specializations' },
    ],
  },
  {
    title: 'Patients',
    icon: <Users size={20} />,
    children: [
      { title: 'Patients List', path: '/admin/patients' },
      { title: 'Add Patient', path: '/admin/patients/add' },
    ],
  },
  {
    title: 'Staff',
    icon: <UserCog size={20} />,
    children: [
      { title: 'Staff List', path: '/admin/staff' },
      { title: 'Add Staff', path: '/admin/staff/add' },
    ],
  },
];

const AdminSidebar = () => {
  const location = useLocation();
  const [expandedItems, setExpandedItems] = useState<string[]>(['Doctors']);

  const toggleExpand = (title: string) => {
    setExpandedItems(prev => 
      prev.includes(title) 
        ? prev.filter(item => item !== title)
        : [...prev, title]
    );
  };

  const isActive = (path: string) => location.pathname === path;
  const isParentActive = (children?: { path: string }[]) => 
    children?.some(child => location.pathname.startsWith(child.path));

  return (
    <aside className="admin-sidebar">
      <div className="admin-sidebar-header">
        <Link to="/admin" className="admin-logo">
          <img src={logo} alt="MedixPro" className="admin-logo-img" />
          
        </Link>
      </div>

      <nav className="admin-sidebar-nav">
        {menuItems.map((item) => (
          <div key={item.title} className="admin-menu-item">
            {item.children ? (
              <>
                <button
                  className={`admin-menu-button ${isParentActive(item.children) ? 'active' : ''} ${expandedItems.includes(item.title) ? 'expanded' : ''}`}
                  onClick={() => toggleExpand(item.title)}
                >
                  <span className="admin-menu-icon">{item.icon}</span>
                  <span className="admin-menu-title">{item.title}</span>
                  {expandedItems.includes(item.title) ? (
                    <ChevronDown size={16} className="admin-menu-arrow" />
                  ) : (
                    <ChevronRight size={16} className="admin-menu-arrow" />
                  )}
                </button>
                {expandedItems.includes(item.title) && (
                  <div className="admin-submenu">
                    {item.children.map((child) => (
                      <Link
                        key={child.path}
                        to={child.path}
                        className={`admin-submenu-link ${isActive(child.path) ? 'active' : ''}`}
                      >
                        {child.title}
                      </Link>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <Link
                to={item.path!}
                className={`admin-menu-button ${isActive(item.path!) ? 'active' : ''}`}
              >
                <span className="admin-menu-icon">{item.icon}</span>
                <span className="admin-menu-title">{item.title}</span>
              </Link>
            )}
          </div>
        ))}
      </nav>

      <div className="admin-sidebar-footer">
        <div className="admin-user-info">
          <div className="admin-user-avatar">SJ</div>
          <div className="admin-user-details">
            <span className="admin-user-name">Dr. Sarah Johnson</span>
            <span className="admin-user-role">Administrator</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default AdminSidebar;
