import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Download, MoreHorizontal, Plus, User, Edit, Calendar, XCircle } from 'lucide-react';
import '../../styles/pages/admin/admin-doctorlist.css';
import { useData } from '@/contexts/AppDataProvider';

const DoctorsList = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');
  const [openActionId, setOpenActionId] = useState<string | null>(null);
  const actionRef = useRef<HTMLDivElement>(null);
  const { doctors, specialties, patients } = useData();
  console.log(doctors)
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (actionRef.current && !actionRef.current.contains(event.target as Node)) {
        setOpenActionId(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredDoctors = doctors.filter(
    (doctor) =>
      doctor.full_name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      doctor.primary_specialization.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDeactivate = (doctorId: string) => {
    // Optional: update state locally
    // const updatedDoctors = doctors.map(d =>
    //   d.id === doctorId ? { ...d, status: d.status === 'Active' ? 'Inactive' : 'Active' } : d
    // );
    // setDoctors(updatedDoctors);
    setOpenActionId(null);
  };

  return (
    <div className="doctors-list-page">
      <div className="doctors-list-header">
        <div>
          <h1>Doctors</h1>
          <p>Manage your medical staff and their information.</p>
        </div>
        <button className="add-doctor-btn" onClick={() => navigate('/admin/doctors/add')}>
          <Plus size={20} />
          Add Doctor
        </button>
      </div>

      <div className="doctors-list-card">
        <div className="doctors-list-card-header">
          <div>
            <h2>Doctors List</h2>
            <p>A list of all doctors in your clinic with their details.</p>
          </div>
          <div className="doctors-list-actions">
            <div className="doctors-search-wrapper">
              <Search size={18} className="doctors-search-icon" />
              <input
                type="text"
                placeholder="Search doctors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="doctors-action-btn"><Filter size={18} /></button>
            <button className="doctors-action-btn"><Download size={18} /></button>
          </div>
        </div>

        <div className="doctors-table-wrapper">
          <table className="doctors-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Specialty</th>
                <th>Status</th>
                <th>Patients</th>
                <th>Experience</th>
                <th>Contact</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredDoctors.map((doctor) => {
                const experience = doctor.professional?.experience_years || 0;
                const profilePhoto = doctor.user?.photo || '';
                const phone = doctor.phone_number || '';
                const email = doctor.email || '';
                const specialty = specialties.find(s => s.code === doctor.primary_specialization)?.label || doctor.primary_specialization;

                return (
                  <tr key={doctor.id}>
                    <td>
                      <div className="doctor-name-cell">
                        <div className="doctor-avatar">
                          {profilePhoto ? <img src={profilePhoto} alt={doctor.full_name} /> : doctor.full_name.charAt(0)}
                        </div>
                        <span>Dr. {doctor.full_name}</span>
                      </div>
                    </td>
                    <td>{specialty}</td>
                    <td>
                      <span className={`status-badge ${doctor?.profile_status?.status || 'Active'}`}>
                        {doctor?.profile_status?.status || 'Active'}
                      </span>
                    </td>
                    <td>{doctor.patients || 0}</td>
                    <td>{experience} years</td>
                    <td>
                      <div className="doctor-contact-cell">
                        <a href={`mailto:${email}`} className="doctor-email">{email}</a>
                        <span className="doctor-phone">{phone}</span>
                      </div>
                    </td>
                    <td>
                      <div className="doctor-actions-wrapper" ref={openActionId === doctor.id ? actionRef : null}>
                        <button
                          className="doctor-actions-btn"
                          onClick={() => setOpenActionId(openActionId === doctor.id ? null : doctor.id)}
                        >
                          <MoreHorizontal size={18} />
                        </button>
                        {openActionId === doctor.id && (
                          <div className="actions-dropdown">
                            <div className="actions-dropdown-header">Actions</div>
                            <button className="actions-dropdown-item"><User size={16} />View profile</button>
                            <button className="actions-dropdown-item"><Edit size={16} />Edit details</button>
                            <button className="actions-dropdown-item"><Calendar size={16} />View schedule</button>
                            <button className="actions-dropdown-item deactivate" onClick={() => handleDeactivate(doctor.id)}>
                              <XCircle size={16} />{doctor.status === 'Active' ? 'Deactivate' : 'Activate'}
                            </button>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DoctorsList;
