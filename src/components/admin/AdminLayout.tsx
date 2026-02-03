import { Outlet, Navigate } from 'react-router-dom';
import { isAdminLoggedIn } from '@/data/adminData';
import AdminSidebar from './AdminSidebar';
import AdminHeader from './AdminHeader';
import '../../styles/components/Admin/admin-layout.css';

const AdminLayout = () => {
  if (!isAdminLoggedIn()) {
    return <Navigate to="/admin" replace />;
  }

  return (
    <div className="admin-layout">
      <AdminSidebar />
      <div className="admin-main">
        <AdminHeader />
        <main className="admin-content">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;
