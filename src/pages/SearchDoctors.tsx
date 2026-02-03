import { useState, useMemo } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Search, MapPin, Heart, CheckCircle, Star, Building2, 
  Video, User, ChevronDown, Phone, SlidersHorizontal, X
} from 'lucide-react';
import Header from '../components/common/Header';
import { mockDoctors, specialties, locations } from '../data/mockData';
import type { Doctor, FilterState } from '../types';
import { Slider } from '@/components/ui/slider';

import '../styles/pages/doctorsearch.css';
import logger from '../utils/logger';

const SearchDoctors = () => {
  const navigate = useNavigate();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [specialtyDropdownOpen, setSpecialtyDropdownOpen] = useState(false);
  const [locationDropdownOpen, setLocationDropdownOpen] = useState(false);
  const [sidebarSpecialtyOpen, setSidebarSpecialtyOpen] = useState(false);
  const [specialtySearch, setSpecialtySearch] = useState('');
  
  const [filters, setFilters] = useState<FilterState>({
    gender: [],
    location: '',
    locationQuery: '',
    feeRange: [500, 3000],
    specialties: [],
    rating: 0,
    consultationType: [],
    searchQuery: '',
    availability: '',
    experience: '',
  });

  const filteredSpecialties = useMemo(() => {
    return specialties.filter(spec => 
      spec.toLowerCase().includes(specialtySearch.toLowerCase())
    );
  }, [specialtySearch]);

  const filteredLocations = useMemo(() => {
    return locations.filter(loc =>
      loc.toLowerCase().includes(filters.locationQuery.toLowerCase())
    );
  }, [filters.locationQuery]);

  const filteredDoctors = useMemo(() => {
    return mockDoctors.filter(doctor => {
      if (filters.gender.length > 0 && !filters.gender.includes(doctor.gender)) return false;
      if (filters.location && doctor.location !== filters.location) return false;
      if (doctor.consultationFee < filters.feeRange[0] || doctor.consultationFee > filters.feeRange[1]) return false;
      if (filters.specialties.length > 0 && !filters.specialties.includes(doctor.specialty)) return false;
      if (filters.rating > 0 && doctor.rating < filters.rating) return false;
      if (filters.consultationType.length > 0 && !filters.consultationType.some(type => doctor.consultationType.includes(type as any))) return false;
      if (filters.searchQuery && !doctor.name.toLowerCase().includes(filters.searchQuery.toLowerCase())) return false;
      if (filters.experience === '1-5' && doctor.experience > 5) return false;
      if (filters.experience === '5+' && doctor.experience < 5) return false;
      return true;
    });
  }, [filters]);

  const handleGenderFilter = (gender: string) => {
    setFilters(prev => ({
      ...prev,
      gender: prev.gender.includes(gender)
        ? prev.gender.filter(g => g !== gender)
        : [gender]
    }));
  };

  const handleAvailabilityFilter = (availability: string) => {
    setFilters(prev => ({
      ...prev,
      availability: prev.availability === availability ? '' : availability
    }));
  };

  const handleExperienceFilter = (experience: string) => {
    setFilters(prev => ({
      ...prev,
      experience: prev.experience === experience ? '' : experience
    }));
  };

  const handleConsultationTypeFilter = (type: string) => {
    setFilters(prev => ({
      ...prev,
      consultationType: prev.consultationType.includes(type)
        ? prev.consultationType.filter(t => t !== type)
        : [type]
    }));
  };

  const handleRatingFilter = (rating: number) => {
    setFilters(prev => ({
      ...prev,
      rating: prev.rating === rating ? 0 : rating
    }));
  };

  const handleSpecialtyToggle = (specialty: string) => {
    setFilters(prev => ({
      ...prev,
      specialties: prev.specialties.includes(specialty)
        ? prev.specialties.filter(s => s !== specialty)
        : [...prev.specialties, specialty]
    }));
  };

  const handleBookAppointment = (doctor: Doctor) => {
    logger.info('Booking appointment for doctor', { doctorId: doctor.id, doctorName: doctor.name }, 'SearchDoctors');
    navigate('/booking/slots', { state: { doctor } });
  };

  const renderStars = (count: number, rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i} 
        size={14} 
        fill={i < count ? '#fbbf24' : 'none'}
        stroke={i < count ? '#fbbf24' : '#d1d5db'}
      />
    ));
  };

  const FilterContent = () => (
    <>
      <h2 className="filters-title">Filter</h2>

      {/* Gender Filter */}
      <div className="filter-group">
        <h3 className="filter-group-title">Gender</h3>
        <div className="filter-group-content">
          <label className="filter-radio">
            <input 
              type="radio" 
              name="gender"
              checked={filters.gender.includes('male')}
              onChange={() => handleGenderFilter('male')}
            />
            <span>Male Gender</span>
          </label>
          <label className="filter-radio">
            <input 
              type="radio"
              name="gender"
              checked={filters.gender.includes('female')}
              onChange={() => handleGenderFilter('female')}
            />
            <span>Female Gender</span>
          </label>
        </div>
      </div>

      {/* Availability Filter */}
      <div className="filter-group">
        <h3 className="filter-group-title">Availability</h3>
        <div className="filter-group-content">
          <label className="filter-radio">
            <input 
              type="radio"
              name="availability"
              checked={filters.availability === 'today'}
              onChange={() => handleAvailabilityFilter('today')}
            />
            <span>Available Today</span>
          </label>
          <label className="filter-radio">
            <input 
              type="radio"
              name="availability"
              checked={filters.availability === 'tomorrow'}
              onChange={() => handleAvailabilityFilter('tomorrow')}
            />
            <span>Available Tomorrow</span>
          </label>
          <label className="filter-radio">
            <input 
              type="radio"
              name="availability"
              checked={filters.availability === 'week'}
              onChange={() => handleAvailabilityFilter('week')}
            />
            <span>Available in Next 7 Days</span>
          </label>
          <label className="filter-radio">
            <input 
              type="radio"
              name="availability"
              checked={filters.availability === 'month'}
              onChange={() => handleAvailabilityFilter('month')}
            />
            <span>Available in Next 30 Days</span>
          </label>
        </div>
      </div>

      {/* Consultation Fee Filter */}
      <div className="filter-group">
        <h3 className="filter-group-title">Consultation Fee</h3>
        <div className="filter-fee-range">
          <div className="fee-range-labels">
            <span>R500</span>
            <span>R3000</span>
          </div>
          <Slider
            value={filters.feeRange}
            onValueChange={(value) => setFilters(prev => ({ ...prev, feeRange: value as [number, number] }))}
            min={500}
            max={3000}
            step={100}
            className="fee-slider"
          />
          <p className="fee-range-display">Price: R{filters.feeRange[0]} - R{filters.feeRange[1]}</p>
        </div>
      </div>

      {/* Specialty Filter */}
      <div className="filter-group">
        <h3 className="filter-group-title">Speciality</h3>
        <div className="specialty-filter-container">
          <button 
            className="specialty-select-btn"
            onClick={() => setSidebarSpecialtyOpen(!sidebarSpecialtyOpen)}
          >
            <span>{filters.specialties.length > 0 ? `${filters.specialties.length} selected` : 'Select Speciality'}</span>
            <ChevronDown size={16} className={sidebarSpecialtyOpen ? 'rotate-180' : ''} style={{ transition: 'transform 0.2s' }} />
          </button>
          {sidebarSpecialtyOpen && (
            <div className="specialty-dropdown-menu">
              <div className="specialty-search-input">
                <Search size={16} />
                <input
                  type="text"
                  placeholder="Search speciality..."
                  value={specialtySearch}
                  onChange={(e) => setSpecialtySearch(e.target.value)}
                  onClick={(e) => e.stopPropagation()}
                />
              </div>
              <div className="specialty-checkbox-list">
                {filteredSpecialties.map(spec => (
                  <label key={spec} className="specialty-checkbox-item">
                    <input
                      type="checkbox"
                      checked={filters.specialties.includes(spec)}
                      onChange={() => handleSpecialtyToggle(spec)}
                    />
                    <span>{spec}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Experience Filter */}
      <div className="filter-group">
        <h3 className="filter-group-title">Experience</h3>
        <div className="filter-group-content">
          <label className="filter-radio">
            <input 
              type="radio"
              name="experience"
              checked={filters.experience === '1-5'}
              onChange={() => handleExperienceFilter('1-5')}
            />
            <span>1-5 Years</span>
          </label>
          <label className="filter-radio">
            <input 
              type="radio"
              name="experience"
              checked={filters.experience === '5+'}
              onChange={() => handleExperienceFilter('5+')}
            />
            <span>5+ Years</span>
          </label>
        </div>
      </div>

      {/* Online Consultation Filter */}
      <div className="filter-group">
        <h3 className="filter-group-title">Online Consultation</h3>
        <div className="filter-group-content">
          <label className="filter-radio">
            <input 
              type="radio"
              name="consultationType"
              checked={filters.consultationType.includes('video')}
              onChange={() => handleConsultationTypeFilter('video')}
            />
            <span>Video Call</span>
          </label>
          <label className="filter-radio">
            <input 
              type="radio"
              name="consultationType"
              checked={filters.consultationType.includes('audio')}
              onChange={() => handleConsultationTypeFilter('audio')}
            />
            <span>Audio Call</span>
          </label>
          <label className="filter-radio">
            <input 
              type="radio"
              name="consultationType"
              checked={filters.consultationType.includes('walk-in')}
              onChange={() => handleConsultationTypeFilter('walk-in')}
            />
            <span>Walk-in</span>
          </label>
        </div>
      </div>

      {/* Rating Filter */}
      <div className="filter-group">
        <h3 className="filter-group-title">By Rating</h3>
        <div className="filter-group-content">
          {[5, 4, 3, 2, 1].map((rating) => (
            <label key={rating} className="filter-radio rating-filter">
              <input 
                type="radio"
                name="rating"
                checked={filters.rating === rating}
                onChange={() => handleRatingFilter(rating)}
              />
              <span className="rating-stars">
                {renderStars(rating, filters.rating)}
                <span className="rating-count">({Math.floor(Math.random() * 50) + 20})</span>
              </span>
            </label>
          ))}
        </div>
      </div>
    </>
  );

  return (
    <div className="search-page">
      <Header />
      
      <div className="search-header-wrapper">
        <div className="search-header">
          <h1>Search Doctor</h1>
          <p className="breadcrumb">
            <Link to="/">Home</Link> / <span>Search Doctor</span>
          </p>
        </div>
      </div>

      {/* Top Search Bar */}
      <div className="search-bar-wrapper">
        <div className="search-bar-container">
          <div className="search-bar-with-location">
            <div className="search-input-group">
              <Search size={18} className="search-icon" />
              <input 
                type="text"
                placeholder="Search doctors, clinics, hospitals..."
                value={filters.searchQuery}
                onChange={(e) => setFilters(prev => ({ ...prev, searchQuery: e.target.value }))}
              />
            </div>
            <div className="search-input-group">
              <MapPin size={18} className="search-icon" />
              <input 
                type="text"
                placeholder="Search location..."
                value={filters.locationQuery}
                onChange={(e) => setFilters(prev => ({ ...prev, locationQuery: e.target.value, location: '' }))}
              />
              {filters.locationQuery && filteredLocations.length > 0 && (
                <div className="dropdown-menu location-dropdown-results">
                  {filteredLocations.map(loc => (
                    <div 
                      key={loc}
                      className="dropdown-item"
                      onClick={() => {
                        setFilters(prev => ({ ...prev, location: loc, locationQuery: loc }));
                      }}
                    >
                      {loc}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
          
          <div className="search-filters-top">
            <div className="dropdown-wrapper">
              <button 
                className="dropdown-btn"
                onClick={() => setSpecialtyDropdownOpen(!specialtyDropdownOpen)}
              >
                {filters.specialties.length > 0 ? `${filters.specialties.length} Specialties` : 'Select Specialty'}
                <ChevronDown size={16} />
              </button>
              {specialtyDropdownOpen && (
                <div className="dropdown-menu">
                  <div className="specialty-search-input">
                    <Search size={16} />
                    <input
                      type="text"
                      placeholder="Search speciality..."
                      value={specialtySearch}
                      onChange={(e) => setSpecialtySearch(e.target.value)}
                      onClick={(e) => e.stopPropagation()}
                    />
                  </div>
                  <div className="specialty-checkbox-list">
                    {filteredSpecialties.map(spec => (
                      <label key={spec} className="specialty-checkbox-item">
                        <input
                          type="checkbox"
                          checked={filters.specialties.includes(spec)}
                          onChange={() => handleSpecialtyToggle(spec)}
                        />
                        <span>{spec}</span>
                      </label>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="dropdown-wrapper">
              <button 
                className="location-btn"
                onClick={() => setLocationDropdownOpen(!locationDropdownOpen)}
              >
                <MapPin size={16} />
                {filters.location || 'Location'}
              </button>
              {locationDropdownOpen && (
                <div className="dropdown-menu">
                  <div 
                    className="dropdown-item"
                    onClick={() => {
                      setFilters(prev => ({ ...prev, location: '', locationQuery: '' }));
                      setLocationDropdownOpen(false);
                    }}
                  >
                    All Locations
                  </div>
                  {locations.map(loc => (
                    <div 
                      key={loc}
                      className="dropdown-item"
                      onClick={() => {
                        setFilters(prev => ({ ...prev, location: loc, locationQuery: loc }));
                        setLocationDropdownOpen(false);
                      }}
                    >
                      {loc}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="search-content">
        <div className="doctors-count-row">
          <p className="doctors-count">
            <strong>{filteredDoctors.length} Doctors</strong> found
          </p>
          
          {/* Mobile Filter Button */}
          <button 
            className="mobile-filter-btn"
            onClick={() => setMobileFilterOpen(true)}
          >
            <SlidersHorizontal size={16} />
            <span>Filters</span>
          </button>
          
          {/* Simple Mobile Filter Drawer */}
          {mobileFilterOpen && (
            <>
              <div 
                className="mobile-filter-overlay"
                onClick={() => setMobileFilterOpen(false)}
              />
              <div className="mobile-filter-drawer">
                <div className="mobile-filter-header">
                  <h3>Filters</h3>
                  <button 
                    className="mobile-filter-close"
                    onClick={() => setMobileFilterOpen(false)}
                  >
                    <X size={20} />
                  </button>
                </div>
                <div className="mobile-filter-content">
                  <FilterContent />
                </div>
              </div>
            </>
          )}
        </div>

        <div className="search-layout">
          {/* Desktop Filters Sidebar */}
          <aside className="filters-sidebar">
            <FilterContent />
          </aside>

          <main className="doctors-section">
            <div className="doctors-list">
              {filteredDoctors.map((doctor) => (
                <article key={doctor.id} className="doctor-card">
                  <div className="doctor-image-container">
                    <div className="doctor-image-placeholder">
                      <User size={32} strokeWidth={1} />
                    </div>
                    <button className="doctor-favorite">
                      <Heart size={16} />
                    </button>
                  </div>

                  <div className="doctor-info">
                    <h3 className="doctor-name">
                      {doctor.name}
                      <CheckCircle size={14} className="verified-icon" />
                    </h3>
                    <p className="doctor-specialty">{doctor.specialty}</p>
                    
                    <span className="availability-badge-inline">
                      Available {doctor.availability === 'today' ? 'Today' : doctor.availability === 'tomorrow' ? 'Tomorrow' : 'This Week'}
                    </span>
                    
                    <div className="doctor-details">
                      <div className="doctor-detail">
                        <MapPin size={14} />
                        <span>{doctor.address}</span>
                      </div>
                      <div className="doctor-detail">
                        <Building2 size={14} />
                        <span>{doctor.experience} Years of Experience</span>
                      </div>
                    </div>

                    <div className="doctor-meta">
                      <div className="doctor-rating">
                        <Star size={14} fill="currentColor" />
                        <span className="rating-value">{doctor.rating}</span>
                        <span className="reviews">({doctor.reviewCount} Reviews)</span>
                      </div>
                      <div className="doctor-fee">
                        <span>R{doctor.consultationFee}</span>
                      </div>
                    </div>

                    <div className="consultation-types">
                      {doctor.consultationType.includes('video') && (
                        <span className="consultation-badge">
                          <Video size={12} />
                          Video Call
                        </span>
                      )}
                      {doctor.consultationType.includes('audio') && (
                        <span className="consultation-badge">
                          <Phone size={12} />
                          Audio Call
                        </span>
                      )}
                      {doctor.consultationType.includes('walk-in') && (
                        <span className="consultation-badge">
                          <User size={12} />
                          Walk-in
                        </span>
                      )}
                    </div>
                    
                    <button 
                      className="btn-book-mobile"
                      onClick={() => handleBookAppointment(doctor)}
                    >
                      Book Appointment
                    </button>
                  </div>

                  <div className="doctor-actions">
                    <span className="availability-badge">
                      Available {doctor.availability === 'today' ? 'Today' : doctor.availability === 'tomorrow' ? 'Tomorrow' : 'This Week'}
                    </span>
                    <button 
                      className="btn-book"
                      onClick={() => handleBookAppointment(doctor)}
                    >
                      Book Appointment
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default SearchDoctors;