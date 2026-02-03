import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { getPatients, savePatients} from '@/data/adminData';
import type {Patient } from '@/data/adminData';
import { Search, Filter, Download, MoreHorizontal, Plus, User, Edit, FileText, XCircle } from 'lucide-react';
import '../../styles/pages/admin/patient-list.css';

const PatientsList = () => {
  const navigate = useNavigate();
  const [patients, setPatients] = useState<Patient[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [openActionId, setOpenActionId] = useState<string | null>(null);
  const actionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setPatients(getPatients());
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (actionRef.current && !actionRef.current.contains(event.target as Node)) {
        setOpenActionId(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredPatients = patients.filter(
    (patient) =>
      `${patient.firstName} ${patient.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.condition?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      patient.assignedDoctor?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleDeactivate = (patientId: string) => {
    const updatedPatients = patients.map(p => 
      p.id === patientId 
        ? { ...p, status: p.status === 'Active' ? 'Inactive' as const : 'Active' as const }
        : p
    );
    setPatients(updatedPatients);
    savePatients(updatedPatients);
    setOpenActionId(null);
  };

  const calculateAge = (dateOfBirth: string) => {
    const today = new Date();
    const birthDate = new Date(dateOfBirth);
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  return (
    <div className="patients-list-page">
      <div className="patients-list-header">
        <div>
          <h1>Patients</h1>
          <p>Manage your patients and their medical records.</p>
        </div>
        <button className="add-patient-btn" onClick={() => navigate('/admin/patients/add')}>
          <Plus size={20} />
          Add Patient
        </button>
      </div>

      <div className="patients-list-card">
        <div className="patients-list-card-header">
          <div>
            <h2>Patients List</h2>
            <p>A list of all patients in your clinic with their details.</p>
          </div>
          <div className="patients-list-actions">
            <div className="patients-search-wrapper">
              <Search size={18} className="patients-search-icon" />
              <input
                type="text"
                placeholder="Search patients..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="patients-action-btn">
              <Filter size={18} />
              Filters
            </button>
            <button className="patients-action-btn icon-only">
              <Download size={18} />
            </button>
          </div>
        </div>

        <div className="patients-table-wrapper">
          <table className="patients-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Age/Gender</th>
                <th>Status</th>
                <th>Last Visit</th>
                <th>Condition</th>
                <th>Doctor</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredPatients.map((patient) => (
                <tr key={patient.id}>
                  <td>
                    <div className="patient-name-cell">
                      <div className="patient-avatar">
                        {patient.profilePhoto ? (
                          <img src={patient.profilePhoto} alt={`${patient.firstName} ${patient.lastName}`} />
                        ) : (
                          `${patient.firstName[0]}${patient.lastName[0]}`
                        )}
                      </div>
                      <span>{patient.firstName} {patient.lastName}</span>
                    </div>
                  </td>
                  <td>{calculateAge(patient.dateOfBirth)} • {patient.gender}</td>
                  <td>
                    <span className={`status-badge ${patient.status.toLowerCase()}`}>
                      {patient.status}
                    </span>
                  </td>
                  <td>{patient.lastVisit || 'N/A'}</td>
                  <td>
                    <span className="condition-text">{patient.condition || 'N/A'}</span>
                  </td>
                  <td>
                    <span className="doctor-link">{patient.assignedDoctor || 'Unassigned'}</span>
                  </td>
                  <td>
                    <div className="patient-actions-wrapper" ref={openActionId === patient.id ? actionRef : null}>
                      <button 
                        className="patient-actions-btn"
                        onClick={() => setOpenActionId(openActionId === patient.id ? null : patient.id)}
                      >
                        <MoreHorizontal size={18} />
                      </button>
                      {openActionId === patient.id && (
                        <div className="actions-dropdown">
                          <div className="actions-dropdown-header">Actions</div>
                          <button className="actions-dropdown-item">
                            <User size={16} />
                            View profile
                          </button>
                          <button className="actions-dropdown-item">
                            <Edit size={16} />
                            Edit details
                          </button>
                          <button className="actions-dropdown-item">
                            <FileText size={16} />
                            View records
                          </button>
                          <button 
                            className="actions-dropdown-item deactivate"
                            onClick={() => handleDeactivate(patient.id)}
                          >
                            <XCircle size={16} />
                            {patient.status === 'Active' ? 'Deactivate' : 'Activate'}
                          </button>
                        </div>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default PatientsList;
