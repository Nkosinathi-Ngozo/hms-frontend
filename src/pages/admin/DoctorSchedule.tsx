import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar } from 'lucide-react';
import '../../styles/pages/admin/doctor-schedule.css';

const DoctorSchedule = () => {
  const navigate = useNavigate();

  return (
    <div className="doctor-schedule-page">
      <div className="doctor-schedule-header">
        <button className="back-btn" onClick={() => navigate('/admin/doctors')}>
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1>Doctor Schedule</h1>
          <p>Manage doctor schedules and availability.</p>
        </div>
      </div>

      <div className="schedule-placeholder">
        <Calendar size={64} className="schedule-icon" />
        <h2>Yet to be implemented</h2>
        <p>Doctor schedule management will be available here.This is where the admin will have get to see specific or all doctors schedules</p>
      </div>
    </div>
  );
};

export default DoctorSchedule;
