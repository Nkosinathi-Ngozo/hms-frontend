import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Search, Plus, MoreHorizontal, X } from 'lucide-react';
import { getSpecializations, saveSpecializations} from '@/data/adminData';
import type {  Specialization } from '@/data/adminData';
import '../../styles/pages/admin/specialization.css';
import { useData } from '@/contexts/AppDataProvider';

const Specializations = () => {
  const navigate = useNavigate();
  const [specializations, setSpecializations] = useState<Specialization[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newSpec, setNewSpec] = useState({
    name: '',
    description: '',
    department: '',
  });

  const { specialties, fetchSpecialties, doctors } = useData();
  
  const specializationCounts = doctors.reduce((acc: Record<string, number>, doctor) => {
    const primarySpec = specialties.find(s => s.code === doctor.primary_specialization)?.label || doctor.primary_specialization;
    const secondarySpec = specialties.find(s => s.code === doctor.secondary_specialization)?.label || doctor.secondary_specialization;

    acc[primarySpec] = (acc[primarySpec] || 0) + 1;

    if (secondarySpec && secondarySpec !== primarySpec) {
      acc[secondarySpec] = (acc[secondarySpec] || 0) + 1;
    }

    return acc;
  }, {});

  const specializationCountsArray = Object.entries(specializationCounts).map(([specialty, count]) => ({
    specialty,
    count
  }));
  
  useEffect(() => {
    if (!specialties || specialties.length === 0) {
      fetchSpecialties()
    }
  }, [specialties, fetchSpecialties])

  const filteredSpecs = specialties.filter(
    (spec) =>
      spec.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
      spec.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleAddSpecialization = () => {
    const newSpecialization: Specialization = {
      id: Date.now().toString(),
      ...newSpec,
      doctorCount: 0,
      status: 'Active',
    };
    const updated = [...specializations, newSpecialization];
    setSpecializations(updated);
    saveSpecializations(updated);
    setShowAddModal(false);
    setNewSpec({ name: '', description: '', department: '' });
  };

  // Get top 4 specs for statistics cards
  const topSpecs = specializations.slice(0, 4);

  return (
    <div className="specializations-page">
      <div className="specializations-header">
        <button className="back-btn" onClick={() => navigate('/admin/doctors')}>
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1>Specializations</h1>
          <p>Manage medical specializations in your clinic.</p>
        </div>
      </div>

      <div className="specializations-card">
        <div className="specializations-card-header">
          <div>
            <h2>Specializations List</h2>
            <p>View and manage all medical specializations.</p>
          </div>
          <div className="specializations-actions">
            <div className="specializations-search">
              <Search size={18} className="search-icon" />
              <input
                type="text"
                placeholder="Search specializations..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <button className="add-spec-btn" onClick={() => setShowAddModal(true)}>
              <Plus size={18} />
              Add Specialization
            </button>
          </div>
        </div>

        <div className="specializations-table-wrapper">
          <table className="specializations-table">
            <thead>
              <tr>
              <th>Code</th>
                <th>Name</th>
                <th>Doctors</th>
                <th>Parent</th>
                <th>Type</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredSpecs.map((spec) => (
                <tr key={spec.code}>
                  <td className="spec-name">{spec.code}</td>
                  <td className="spec-desc">{spec.label}</td>
                  <td>  {specializationCounts[spec.label] || 0}
                  </td>
                  <td className="spec-dept">{spec.parent}</td>
                  <td>
                    <span className={`status-badge ${spec.type.toLowerCase()}`}>
                      {spec.type}
                    </span>
                  </td>
                  <td>
                    <button className="spec-actions-btn">
                      <MoreHorizontal size={18} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

    

      {/* Add Modal */}
      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Add New Specialization</h2>
              <button className="modal-close" onClick={() => setShowAddModal(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="modal-body">
              <div className="form-field">
                <label>Name</label>
                <input
                  type="text"
                  value={newSpec.name}
                  onChange={(e) => setNewSpec({ ...newSpec, name: e.target.value })}
                  placeholder="Enter specialization name"
                />
              </div>
              <div className="form-field">
                <label>Description</label>
                <textarea
                  value={newSpec.description}
                  onChange={(e) => setNewSpec({ ...newSpec, description: e.target.value })}
                  placeholder="Enter description"
                  rows={3}
                />
              </div>
              <div className="form-field">
                <label>Department</label>
                <input
                  type="text"
                  value={newSpec.department}
                  onChange={(e) => setNewSpec({ ...newSpec, department: e.target.value })}
                  placeholder="Enter department"
                />
              </div>
            </div>
            <div className="modal-footer">
              <button className="cancel-btn" onClick={() => setShowAddModal(false)}>
                Cancel
              </button>
              <button className="save-btn" onClick={handleAddSpecialization}>
                Add Specialization
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Specializations;
