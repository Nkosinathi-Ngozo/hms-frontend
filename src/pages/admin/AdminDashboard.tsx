import { getDoctors, getSpecializations } from '@/data/adminData';
import { Users, Stethoscope, Calendar, DollarSign } from 'lucide-react';
import '../../styles/pages/admin/admin-dashboard.css'

const AdminDashboard = () => {
  const doctors = getDoctors();
  const specializations = getSpecializations();
  const activeDoctors = doctors.filter(d => d.status === 'Active').length;

  const stats = [
    { title: 'Total Doctors', value: doctors.length, icon: <Stethoscope size={24} />, color: 'blue' },
    { title: 'Active Doctors', value: activeDoctors, icon: <Users size={24} />, color: 'green' },
    { title: 'Specializations', value: specializations.length, icon: <Calendar size={24} />, color: 'purple' },
    { title: 'Total Patients', value: doctors.reduce((acc, d) => acc + d.patients, 0), icon: <DollarSign size={24} />, color: 'orange' },
  ];

  return (
    <div className="admin-dashboard">
      <div className="admin-dashboard-header">
        <h1>Dashboard</h1>
        <p>Welcome back, Administrator</p>
      </div>

      
    </div>
  );
};

export default AdminDashboard;
