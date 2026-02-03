import { useState } from 'react';
import { 
  Search, 
  List, 
  LayoutGrid, 
  Calendar as CalendarIcon,
  Eye,
  X,
  ArrowLeft,
  Mail,
  Phone,
  Video,
  MessageCircle,
  Clock,
  Building2,
  ChevronDown,
  ChevronUp,
  Filter,
  Plus,
  Mic,
  PhoneCall
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Checkbox } from '@/components/ui/checkbox';
import { Calendar } from '@/components/ui/calendar';
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from '@/components/ui/popover';
import { format } from 'date-fns';
import '../../styles/pages/patient/patient-appointment.css';

type AppointmentStatus = 'upcoming' | 'cancelled' | 'completed';

interface Appointment {
  id: string;
  doctorName: string;
  doctorEmail: string;
  doctorPhone: string;
  date: string;
  time: string;
  visitType: string;
  appointmentType: string;
  status: AppointmentStatus;
  isNew?: boolean;
  consultationFee: string;
  clinicLocation: string;
  location: string;
  personWithPatient?: string;
  cancelReason?: string;
}

const mockAppointments: Appointment[] = [
  {
    id: 'Apt0001',
    doctorName: 'Adrian',
    doctorEmail: 'adran@medicway.com',
    doctorPhone: '+1 504 368 6874',
    date: '11 Nov 2024',
    time: '10.45 AM',
    visitType: 'General Visit',
    appointmentType: 'Video Call',
    status: 'upcoming',
    consultationFee: 'R200',
    clinicLocation: "Adrian's Dentistry",
    location: 'Pretoria,Nina Park'
  },
  {
    id: 'Apt0002',
    doctorName: 'Dr.Shanta',
    doctorEmail: 'shanta@medicway.com',
    doctorPhone: '+1 832 891 8403',
    date: '05 Nov 2024',
    time: '11:50 AM',
    visitType: 'General Visit',
    appointmentType: 'Audio Call',
    status: 'upcoming',
    isNew: true,
    consultationFee: 'R200',
    clinicLocation: 'City Medical Center',
    location: 'Polokwane'
  },
  {
    id: 'Apt0011',
    doctorName: 'Dr Edalin',
    doctorEmail: 'edalin@medicway.com',
    doctorPhone: '+1 504 368 6874',
    date: '11 Nov 2024',
    time: '10:45 AM',
    visitType: 'General Visit',
    appointmentType: 'Video Call',
    status: 'cancelled',
    consultationFee: 'R200',
    clinicLocation: "Adrian's Dentistry",
    location: 'Rooderpoort,Joburg West',
    personWithPatient: 'Andrew',
    cancelReason: 'Doctor unavailable'
  },

  {
    id: 'Apt0101',
    doctorName: 'Kelly Joseph',
    doctorEmail: 'kelly@medicway.com',
    doctorPhone: '+1 504 368 6874',
    date: '22 Jul 2023',
    time: '12:00 PM',
    visitType: 'General',
    appointmentType: 'Video Call',
    status: 'completed',
    isNew: true,
    consultationFee: 'R200',
    clinicLocation: "Adrian's Dentistry",
    location: 'Gezina,Pretoria',
    personWithPatient: 'Andrew'
  }
];

const appointmentTypes = [
  { id: 'all', label: 'All Type' },
  { id: 'video', label: 'Video Call' },
  { id: 'audio', label: 'Audio Call' },
  { id: 'chat', label: 'Chat' },
  { id: 'direct', label: 'Direct Visit' }
];

const visitTypes = [
  { id: 'all', label: 'All Visit' },
  { id: 'general', label: 'General' },
  { id: 'consultation', label: 'Consultation' },
  { id: 'followup', label: 'Follow-up' },
  { id: 'directvisit', label: 'Direct Visit' }
];

const patientAppointments = () => {
  const navigate = useNavigate();
  const [activeStatus, setActiveStatus] = useState<AppointmentStatus>('upcoming');
  const [searchQuery, setSearchQuery] = useState('');
  const [viewMode, setViewMode] = useState<'list' | 'grid'>('list');
  const [selectedAppointment, setSelectedAppointment] = useState<Appointment | null>(null);
  const [showDetails, setShowDetails] = useState(false);
  
  // Filter state
  const [filterOpen, setFilterOpen] = useState(false);
  const [dateRangeOpen, setDateRangeOpen] = useState(false);
  const [nameSearch, setNameSearch] = useState('');
  const [selectedAppointmentTypes, setSelectedAppointmentTypes] = useState<string[]>(['all']);
  const [selectedVisitTypes, setSelectedVisitTypes] = useState<string[]>(['all']);
  const [nameExpanded, setNameExpanded] = useState(true);
  const [appointmentTypeExpanded, setAppointmentTypeExpanded] = useState(true);
  const [visitTypeExpanded, setVisitTypeExpanded] = useState(true);
  
  // Date selection
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());

  const filteredAppointments = mockAppointments.filter(
    apt => apt.status === activeStatus &&
    (apt.doctorName.toLowerCase().includes(searchQuery.toLowerCase()) ||
     apt.id.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const counts = {
    upcoming: mockAppointments.filter(a => a.status === 'upcoming').length,
    cancelled: mockAppointments.filter(a => a.status === 'cancelled').length,
    completed: mockAppointments.filter(a => a.status === 'completed').length
  };

  const handleViewDetails = (appointment: Appointment) => {
    setSelectedAppointment(appointment);
    setShowDetails(true);
  };

  const handleBack = () => {
    setShowDetails(false);
    setSelectedAppointment(null);
  };

  const handleBookAppointment = () => {
    navigate('/search');
  };

  const getAppointmentTypeIcon = (type: string) => {
    if (type.toLowerCase().includes('video')) return <Video size={14} />;
    if (type.toLowerCase().includes('chat')) return <MessageCircle size={14} />;
    return <Building2 size={14} />;
  };

  const toggleAppointmentType = (typeId: string) => {
    if (typeId === 'all') {
      setSelectedAppointmentTypes(['all']);
    } else {
      const newTypes = selectedAppointmentTypes.filter(t => t !== 'all');
      if (newTypes.includes(typeId)) {
        const filtered = newTypes.filter(t => t !== typeId);
        setSelectedAppointmentTypes(filtered.length ? filtered : ['all']);
      } else {
        setSelectedAppointmentTypes([...newTypes, typeId]);
      }
    }
  };

  const toggleVisitType = (typeId: string) => {
    if (typeId === 'all') {
      setSelectedVisitTypes(['all']);
    } else {
      const newTypes = selectedVisitTypes.filter(t => t !== 'all');
      if (newTypes.includes(typeId)) {
        const filtered = newTypes.filter(t => t !== typeId);
        setSelectedVisitTypes(filtered.length ? filtered : ['all']);
      } else {
        setSelectedVisitTypes([...newTypes, typeId]);
      }
    }
  };

  const handleReset = () => {
    setNameSearch('');
    setSelectedAppointmentTypes(['all']);
    setSelectedVisitTypes(['all']);
  };

  if (showDetails && selectedAppointment) {
    return (
      <div className="appointment-details-view">
        <button className="back-button" onClick={handleBack}>
          <ArrowLeft size={20} />
          <span>Appointment Details</span>
        </button>

        <div className="details-card">
          <div className="details-main">
            <div className="doctor-avatar-large">
              <span>360 x 360</span>
            </div>
            <div className="doctor-info-section">
              <span className="apt-id">#{selectedAppointment.id}</span>
              <h3>{selectedAppointment.doctorName} Hendry</h3>
              <p className="contact-info">
                <Mail size={14} />
                {selectedAppointment.doctorEmail}
              </p>
              <p className="contact-info">
                <Phone size={14} />
                {selectedAppointment.doctorPhone}
              </p>
            </div>
            <div className="appointment-type-section">
              {selectedAppointment.status === 'cancelled' && selectedAppointment.personWithPatient && (
                <div className="person-with-patient">
                  <span className="label">Person with patient</span>
                  <span className="value">{selectedAppointment.personWithPatient}</span>
                </div>
              )}
              <div className="type-info">
                <span className="label">Type of Appointment</span>
                <span className="value">
                  {getAppointmentTypeIcon(selectedAppointment.appointmentType)}
                  {selectedAppointment.appointmentType}
                </span>
              </div>
            </div>
            <div className="status-section">
              <span className={`status-badge ${selectedAppointment.status}`}>
                {selectedAppointment.status.charAt(0).toUpperCase() + selectedAppointment.status.slice(1)}
              </span>
              {selectedAppointment.status === 'cancelled' && (
                <button className="reason-link">Reason</button>
              )}
              <p className="consultation-fee">Consultation Fees: {selectedAppointment.consultationFee}</p>
             
            </div>
          </div>
              <hr className='horizontal-line'></hr>
          <div className="details-footer">
            <div className="detail-item">
              <span className="label">Appointment Date & Time</span>
              <span className="value">{selectedAppointment.date} - {selectedAppointment.time}</span>
            </div>
            {selectedAppointment.status === 'upcoming' && (
              <>
                <div className="detail-item">
                  <span className="label">Clinic Location</span>
                  <span className="value">{selectedAppointment.clinicLocation}</span>
                </div>
                <div className="detail-item">
                  <span className="label">Location</span>
                  <span className="value">{selectedAppointment.location}</span>
                </div>
              </>
            )}
            <div className="detail-item">
              <span className="label">Visit Type</span>
              <span className="value">{selectedAppointment.visitType}</span>
            </div>
            {selectedAppointment.status === 'cancelled' && (
              <>
                <div className="detail-item">
                  <span className="status-reschedule">Status: Reschedule</span>
                </div>
                <Button variant="outline" className="reschedule-btn">
                  Reschedule Appointment
                </Button>
              </>
            )}
            {selectedAppointment.status === 'completed' && (
              <Button variant="outline" className="view-details-btn">
                View Details
              </Button>
            )}
          </div>
        </div>

        <div className="recent-appointments-section">
          <h3>Recent Appointments</h3>
          {/* Recent appointments list would go here */}
        </div>
      </div>
    );
  }

  return (
    <div className="my-appointments">
      <div className="appointments-header">
        <div className="header-left">
          <h2>Appointments</h2>
          <button className="book-appointment-btn" onClick={handleBookAppointment}>
            <Plus size={16} />
            Book Appointment
          </button>
        </div>
        <div className="header-actions">
          <div className="search-box">
            <input 
              type="text" 
              placeholder="Search" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search size={18} />
          </div>
          <button 
            className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
            onClick={() => setViewMode('list')}
          >
            <List size={18} />
          </button>
          <button 
            className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
          >
            <LayoutGrid size={18} />
          </button>
        </div>
      </div>

      <div className="appointments-controls">
        <div className="status-tabs">
          <button 
            className={`status-tab ${activeStatus === 'upcoming' ? 'active' : ''}`}
            onClick={() => setActiveStatus('upcoming')}
          >
            Upcoming <span className="count">{counts.upcoming}</span>
          </button>
          <button 
            className={`status-tab ${activeStatus === 'cancelled' ? 'active' : ''}`}
            onClick={() => setActiveStatus('cancelled')}
          >
            Cancelled <span className="count">{counts.cancelled}</span>
          </button>
          <button 
            className={`status-tab ${activeStatus === 'completed' ? 'active' : ''}`}
            onClick={() => setActiveStatus('completed')}
          >
            Completed <span className="count">{counts.completed}</span>
          </button>
        </div>
        <div className="filter-actions">
          {/* Date Picker */}
          <Popover open={dateRangeOpen} onOpenChange={setDateRangeOpen}>
            <PopoverTrigger asChild>
              <button className="date-range-btn">
                <CalendarIcon size={16} />
                <span>
                  {selectedDate ? format(selectedDate, "dd MMM yyyy") : "Select date"}
                </span>
              </button>
            </PopoverTrigger>
            <PopoverContent className="date-picker-popover" align="end" sideOffset={8}>
              <Calendar
                mode="single"
                selected={selectedDate}
                onSelect={(date) => {
                  setSelectedDate(date);
                  setDateRangeOpen(false);
                }}
                className="pointer-events-auto"
              />
            </PopoverContent>
          </Popover>

          {/* Filter Dropdown */}
          <Popover open={filterOpen} onOpenChange={setFilterOpen}>
            <PopoverTrigger asChild>
              <button className="filter-dropdown-btn">
                <Filter size={16} />
                <span>Filter By</span>
                <ChevronDown size={14} className={`chevron ${filterOpen ? 'rotated' : ''}`} />
              </button>
            </PopoverTrigger>
            <PopoverContent className="filter-popover" align="end" sideOffset={8}>
              <div className="filter-content">
                {/* Name Section */}
                <div className="filter-section">
                  <button 
                    className="filter-section-header"
                    onClick={() => setNameExpanded(!nameExpanded)}
                  >
                    <span>Name</span>
                    {nameExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                  {nameExpanded && (
                    <div className="filter-section-content">
                      <div className="filter-search-box">
                        <input 
                          type="text" 
                          placeholder="Search" 
                          value={nameSearch}
                          onChange={(e) => setNameSearch(e.target.value)}
                        />
                        <Search size={14} />
                      </div>
                    </div>
                  )}
                </div>

                {/* Appointment Type Section */}
                <div className="filter-section">
                  <button 
                    className="filter-section-header"
                    onClick={() => setAppointmentTypeExpanded(!appointmentTypeExpanded)}
                  >
                    <span>Appointment Type</span>
                    <div className="header-right">
                      <span className="radio-indicator"></span>
                      {appointmentTypeExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                    </div>
                  </button>
                  {appointmentTypeExpanded && (
                    <div className="filter-section-content">
                      {appointmentTypes.map((type) => (
                        <label key={type.id} className="filter-checkbox-item">
                          <Checkbox
                            checked={selectedAppointmentTypes.includes(type.id)}
                            onCheckedChange={() => toggleAppointmentType(type.id)}
                          />
                          <span>{type.label}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                {/* Visit Type Section */}
                <div className="filter-section">
                  <button 
                    className="filter-section-header"
                    onClick={() => setVisitTypeExpanded(!visitTypeExpanded)}
                  >
                    <span>Visit Type</span>
                    {visitTypeExpanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                  {visitTypeExpanded && (
                    <div className="filter-section-content">
                      {visitTypes.map((type) => (
                        <label key={type.id} className="filter-checkbox-item">
                          <Checkbox
                            checked={selectedVisitTypes.includes(type.id)}
                            onCheckedChange={() => toggleVisitType(type.id)}
                          />
                          <span>{type.label}</span>
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                {/* Filter Actions */}
                <div className="filter-actions-row">
                  <button className="reset-btn" onClick={handleReset}>Reset</button>
                  <button className="filter-now-btn" onClick={() => setFilterOpen(false)}>Filter Now</button>
                </div>
              </div>
            </PopoverContent>
          </Popover>
        </div>
      </div>

      <div className="appointments-table-container">
        {/* Table Header */}
        <div className={`appointments-table-header ${activeStatus !== 'upcoming' ? 'cancelled-header' : ''}`}>
          <span className="table-header-cell">Doctor</span>
          <span className="table-header-cell">Appt Date</span>
          <span className="table-header-cell">{activeStatus === 'upcoming' ? 'Purpose' : 'Visit Type'}</span>
          {activeStatus === 'upcoming' && <span className="table-header-cell">Contact</span>}
          <span className="table-header-cell">Action</span>
        </div>

        <div className={`appointments-list ${viewMode}`}>
          {filteredAppointments.map((appointment) => (
            <div 
              key={appointment.id} 
              className={`appointment-card ${viewMode === 'grid' ? 'grid-card' : ''}`}
            >
              {viewMode === 'list' ? (
                <>
                  <div className="appointment-doctor">
                    <div className="doctor-avatar">
                      <span>60 x 60</span>
                    </div>
                    <div className="doctor-details">
                      <span className="apt-id">#{appointment.id}</span>
                      <h4>
                        {appointment.doctorName}
                        {appointment.isNew && <span className="new-badge">New</span>}
                      </h4>
                    </div>
                  </div>
                  <div className="appointment-datetime">
                    <p className="date">
                      <Clock size={14} />
                      {appointment.date} {appointment.time}
                    </p>
                    <p className="type">{appointment.visitType} | {appointment.appointmentType}</p>
                  </div>
                  <div className="appointment-contact">
                    <p><Mail size={14} /> {appointment.doctorEmail}</p>
                    <p><Phone size={14} /> {appointment.doctorPhone}</p>
                  </div>
                  <div className="appointment-actions">
                    <button className="action-btn view" onClick={() => handleViewDetails(appointment)}>
                      <Eye size={18} />
                    </button>
                    <button className="action-btn message">
                      <MessageCircle size={18} />
                    </button>
                    <button className="action-btn cancel">
                      <X size={18} />
                    </button>
                    
                    {activeStatus !== 'upcoming' && (
                      <button 
                        className="view-details-btn"
                        onClick={() => handleViewDetails(appointment)}
                      >
                        View Details
                      </button>
                    )}
                  </div>
                </>
              ) : (
                <>
                  <div className="grid-card-header">
                    <div className="grid-doctor-info">
                      <div className="doctor-avatar">
                        <span>48 x 48</span>
                      </div>
                      <div className="doctor-details">
                        <span className="apt-id">#{appointment.id}</span>
                        <h4>{appointment.doctorName}</h4>
                        <span className="visit-type">{appointment.visitType}</span>
                      </div>
                    </div>
                    <div className="grid-type-icon">
                      {appointment.appointmentType.toLowerCase().includes('video') && <Video size={18} />}
                      {appointment.appointmentType.toLowerCase().includes('audio') && <Mic size={18} />}
                      {appointment.appointmentType.toLowerCase().includes('direct') && <Building2 size={18} />}
                      {appointment.appointmentType.toLowerCase().includes('chat') && <MessageCircle size={18} />}
                    </div>
                  </div>
                  <div className="grid-card-datetime">
                    <span className="date-item">
                      <Clock size={14} />
                      {appointment.date}
                    </span>
                    <span className="time-item">
                      <Clock size={14} />
                      {appointment.time}
                    </span>
                  </div>
                  <div className="grid-card-actions">
                    <div className="action-buttons">
                      <button className="action-btn view" onClick={() => handleViewDetails(appointment)}>
                        <Eye size={16} />
                      </button>
                      <button className="action-btn message">
                        <MessageCircle size={16} />
                      </button>
                      <button className="action-btn cancel">
                        <X size={16} />
                      </button>
                    </div>
                    
                    {activeStatus !== 'upcoming' && (
                      <button 
                        className="view-details-btn"
                        onClick={() => handleViewDetails(appointment)}
                      >
                        View Details
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default patientAppointments;