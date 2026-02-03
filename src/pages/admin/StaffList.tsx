import { useState, useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { getStaff, saveStaff } from '@/data/adminData';
import type { Staff } from '@/data/adminData';
import { Search, Filter, MoreVertical, Plus, Users, UserPlus, Settings, Download, LayoutGrid, List } from 'lucide-react';
import '../../styles/pages/admin/staff-list.css'

const StaffList = () => {
  const navigate = useNavigate();
  const [staff, setStaff] = useState<Staff[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [openActionId, setOpenActionId] = useState<string | null>(null);
  const actionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setStaff(getStaff());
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

  const filteredStaff = staff.filter(
    (s) =>
      `${s.firstName} ${s.lastName}`.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.department.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleStatusChange = (staffId: string) => {
    const updatedStaff = staff.map(s => 
      s.id === staffId 
        ? { ...s, status: s.status === 'Active' ? 'Inactive' as const : 'Active' as const }
        : s
    );
    setStaff(updatedStaff);
    saveStaff(updatedStaff);
    setOpenActionId(null);
  };

  // Stats
  const totalStaff = staff.length;
  const activeStaff = staff.filter(s => s.status === 'Active').length;
  const onLeaveStaff = staff.filter(s => s.status === 'On Leave').length;
  const inactiveStaff = staff.filter(s => s.status === 'Inactive').length;

  // Departments count
  const departmentCounts = staff.reduce((acc, s) => {
    acc[s.department] = (acc[s.department] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const departmentColors: Record<string, string> = {
    'Medical': 'hsl(210, 100%, 50%)',
    'Nursing': 'hsl(142, 76%, 45%)',
    'Administration': 'hsl(45, 93%, 50%)',
    'Laboratory': 'hsl(25, 95%, 53%)',
    'Pharmacy': 'hsl(280, 87%, 50%)',
    'Radiology': 'hsl(340, 82%, 52%)',
    'Therapy': 'hsl(190, 95%, 45%)',
    'Support': 'hsl(160, 60%, 45%)',
  };

  return (
    <div className="staff-list-page">
      <div className="staff-list-header">
        <div>
          <h1>Staff Management</h1>
          <p>Manage clinic staff, roles, and permissions</p>
        </div>
        <div className="header-actions">
          <button className="add-staff-btn" onClick={() => navigate('/admin/staff/add')}>
            <UserPlus size={20} />
            Add New Staff
          </button>
          <button className="more-options-btn">
            <Settings size={18} />
            More Options
          </button>
        </div>
      </div>

      <div className="staff-content-wrapper">
        <div className="staff-main-content">
          <div className="staff-list-card">
            <div className="staff-list-card-header">
              <h2>Staff Directory</h2>
              <div className="staff-list-actions">
                <div className="staff-search-wrapper">
                  <Search size={18} className="staff-search-icon" />
                  <input
                    type="text"
                    placeholder="Search staff..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                  />
                </div>
                <button className="staff-action-btn">
                  <Filter size={18} />
                </button>
              </div>
            </div>

            <div className="view-toggle">
              <button 
                className={`view-toggle-btn ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
              >
                <List size={16} />
                List View
              </button>
              <button 
                className={`view-toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
              >
                <LayoutGrid size={16} />
                Grid View
              </button>
            </div>

            <div className="staff-table-wrapper">
              <table className="staff-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Role</th>
                    <th>Department</th>
                    <th>Contact</th>
                    <th>Joined</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredStaff.map((s) => (
                    <tr key={s.id}>
                      <td>
                        <div className="staff-name-cell">
                          <div className="staff-avatar">
                            {s.profilePhoto ? (
                              <img src={s.profilePhoto} alt={`${s.firstName} ${s.lastName}`} />
                            ) : (
                              `${s.firstName[0]}${s.lastName[0]}`
                            )}
                          </div>
                          <span>{s.firstName} {s.lastName}</span>
                        </div>
                      </td>
                      <td>{s.jobTitle}</td>
                      <td>{s.department}</td>
                      <td>
                        <div className="staff-contact-cell">
                          <a href={`mailto:${s.email}`} className="staff-email">{s.email}</a>
                          <span className="staff-phone">{s.phone}</span>
                        </div>
                      </td>
                      <td>{new Date(s.joinedDate).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</td>
                      <td>
                        <span className={`status-badge ${s.status.toLowerCase().replace(' ', '-')}`}>
                          {s.status}
                        </span>
                      </td>
                      <td>
                        <div className="staff-actions-wrapper" ref={openActionId === s.id ? actionRef : null}>
                          <button 
                            className="staff-actions-btn"
                            onClick={() => setOpenActionId(openActionId === s.id ? null : s.id)}
                          >
                            <MoreVertical size={18} />
                          </button>
                          {openActionId === s.id && (
                            <div className="actions-dropdown">
                              <button className="actions-dropdown-item">View Profile</button>
                              <button className="actions-dropdown-item">Edit Details</button>
                              <button className="actions-dropdown-item">View Schedule</button>
                              <button 
                                className="actions-dropdown-item deactivate"
                                onClick={() => handleStatusChange(s.id)}
                              >
                                {s.status === 'Active' ? 'Deactivate' : 'Activate'}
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

            <div className="staff-table-footer">
              <span>Showing 1-{filteredStaff.length} of {totalStaff} staff members</span>
              <div className="pagination-controls">
                <button className="pagination-btn" disabled>Previous</button>
                <button className="pagination-btn">Next</button>
              </div>
            </div>
          </div>
        </div>

        <div className="staff-sidebar">
          <div className="sidebar-card">
            <div className="sidebar-card-header">
              <h3>Staff Overview</h3>
              <Users size={20} />
            </div>
            <div className="overview-number">{totalStaff}</div>
            <span className="overview-label">Total Staff</span>
            <div className="overview-stats">
              <div className="overview-stat">
                <span className="stat-label">Active</span>
                <span className="stat-value active">{activeStaff}</span>
                <span className="stat-percent">{Math.round((activeStaff / totalStaff) * 100)}%</span>
              </div>
              <div className="overview-stat">
                <span className="stat-label">Inactive</span>
                <span className="stat-value inactive">{inactiveStaff}</span>
                <span className="stat-percent">{Math.round((inactiveStaff / totalStaff) * 100)}%</span>
              </div>
            </div>
          </div>

          <div className="sidebar-card">
            <h3>Quick Actions</h3>
            <div className="quick-actions-list">
              <button className="quick-action-item" onClick={() => navigate('/admin/staff/add')}>
                <UserPlus size={18} />
                Add New Staff
              </button>
              <button className="quick-action-item" onClick={() => navigate('/admin/staff/roles')}>
                <Settings size={18} />
                Manage Roles
              </button>
              <button className="quick-action-item">
                <Download size={18} />
                Export Staff List
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StaffList;
