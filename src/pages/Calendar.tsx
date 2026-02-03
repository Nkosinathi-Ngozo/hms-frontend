import { useState } from "react";
import "../styles/pages/calender.css";
import todayIcon from "../assets/img/icons/today-icon.svg";
import { BuildingIcon, StarIcon, UserIcon } from "lucide-react";
import Calendar from "react-calendar";
import "react-calendar/dist/Calendar.css";
import Header from '../components/common/Header';
import { useNavigate,useLocation } from "react-router-dom";
import logger from '../utils/logger';


const CLOCK_SVG = (
  <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden>
    <path
      fill="currentColor"
      d="M12 1a11 11 0 1 0 11 11A11.013 11.013 0 0 0 12 1zm1 12.414V7a1 1 0 0 0-2 0v6a1 1 0 0 0 .293.707l3 3a1 1 0 0 0 1.414-1.414z"
    />
  </svg>
);

function generateDateArray(startDate: Date, endDate: Date) {
  const arr: Date[] = [];
  const d = new Date(startDate);
  while (d <= endDate) {
    arr.push(new Date(d));
    d.setDate(d.getDate() + 1);
  }
  return arr;
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

interface Slot {
  start: string;
  end: string;
  label: string;
}

function generateAllSlotsForRanges(sessionMinutes = 30): Slot[] {
  const slots: Slot[] = [];
  for (let hour = 9; hour < 20; hour++) {
    for (let m = 0; m < 60; m += sessionMinutes) {
      const start = `${pad(hour)}:${pad(m)}`;
      let endHour = hour;
      let endMin = m + sessionMinutes;
      if (endMin >= 60) {
        endHour += 1;
        endMin -= 60;
      }
      const end = `${pad(endHour)}:${pad(endMin)}`;
      slots.push({ start, end, label: `${start} - ${end}` });
    }
  }
  return slots;
}

function splitSlotsBySession(allSlots: Slot[]) {
  const morning = allSlots.filter((s) => s.start >= "09:00" && s.start < "12:00");
  const afternoon = allSlots.filter((s) => s.start >= "12:00" && s.start < "16:00");
  const evening = allSlots.filter((s) => s.start >= "16:00" && s.start < "20:00");
  return { morning, afternoon, evening };
}

export default function BookingPage() {
  const location = useLocation();
  const { doctor } = location.state || {};
  const navigate = useNavigate();

  const [dateRange, setDateRange] = useState<{ start: string; end: string }>({ start: "", end: "" });
  const [days, setDays] = useState<Date[]>([]);
  const [selectedDay, setSelectedDay] = useState<Date | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [visibleCounts, setVisibleCounts] = useState({ morning: 3, afternoon: 3, evening: 3 });
  const [showCalendar, setShowCalendar] = useState(false);

  const allSlots = generateAllSlotsForRanges(30);
  const groupedAll = splitSlotsBySession(allSlots);

  const onSelectDay = (day: Date) => {
    setSelectedDay(day);
    setSelectedSlot(null);
    setVisibleCounts({ morning: 3, afternoon: 3, evening: 3 });
  };

  const onLoadMore = (group: "morning" | "afternoon" | "evening") => {
    setVisibleCounts((prev) => ({ ...prev, [group]: Math.min((prev[group] || 0) + 3, groupedAll[group].length) }));
  };

  const isSlotAvailable = (date: Date, slotLabel: string) => {
    const key = date.toDateString() + slotLabel;
    let sum = 0;
    for (let i = 0; i < key.length; i++) sum += key.charCodeAt(i);
    return sum % 10 < 6;
  };

  const displayRangeText =
    dateRange.start && dateRange.end
      ? `${new Date(dateRange.start).toLocaleDateString()} → ${new Date(dateRange.end).toLocaleDateString()}`
      : "";

  const handleNext = () => {
    if (!selectedDay || !selectedSlot) return;

    logger.info(
      "Proceeding to patient form",
      {
        doctor: doctor?.name,
        date: selectedDay.toISOString(),
        slot: selectedSlot,
      },
      "SelectSlot"
    );

    navigate("/booking/patient-info", {
      state: {
        doctor,
        selectedDate: selectedDay.toISOString(),
        selectedSlot,
      },
    });
  };

  return (
    <div className="search-page">
      <Header />
    <div className="booking-page">

      <div className="booking-header">
        <h1>Booking</h1>
        <div className="breadcrumb">Home / Booking</div>
      </div>

      <div>
        <div>
        <button className="back-btn" onClick={() => window.history.back()}>
            ← Back
        </button>
        </div>
        <div className="booking-body">
            
            <div className="left-col">
            <h3 className="doctor-summary-title">Select Available Slots</h3>

            {/* Date Range Picker */}
            <div className="booking-date choose-date-book">
            <p style={{ color: "#8C8C8C" }}>Choose Date</p>

            <div
                className="bookingrange date-range-cont"
                onClick={() => setShowCalendar(!showCalendar)}
            >
                <img src={todayIcon} alt="calendar" className="calendar-icon" />

                <input
                type="text"
                value={displayRangeText}
                readOnly
                className="calendar-input"
                placeholder="Select date"
                />

                <i className="fas fa-chevron-down"></i>
            </div>

                {showCalendar && (
                    <div className="calendar-popup">
                        <Calendar
                            selectRange
                            allowPartialRange
                            minDate={new Date()} // disable past days
                            onChange={(value) => {
                                if (Array.isArray(value)) {
                                const [start, end] = value;

                                if (start && end) {
                                    setDateRange({
                                    start: start.toISOString().split("T")[0],
                                    end: end.toISOString().split("T")[0],
                                    });

                                    setDays(generateDateArray(start, end));
                                    setSelectedDay(start);
                                    setSelectedSlot(null);
                                    setVisibleCounts({
                                    morning: 3,
                                    afternoon: 3,
                                    evening: 3,
                                    });

                                    setShowCalendar(false); 
                                }
                                }
                            }}
                        />

                    </div>
                )}
                </div>


            {/* Weekly Strip */}
            {selectedDay && (
                <div className="slots-card">
                <div className="date-strip">
                    {days.map((d, i) => (
                    <button
                        key={i}
                        className={`date-pill ${selectedDay.toDateString() === d.toDateString() ? "active" : ""}`}
                        onClick={() => onSelectDay(d)}
                    >
                        {d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" })}
                    </button>
                    ))}
                </div>

                {/* Slots by period */}
                <div className="sessions-row">
                    {(["morning", "afternoon", "evening"] as const).map((group) => (
                    <div className="session-col" key={group}>
                        <div className="session-title">{group.charAt(0).toUpperCase() + group.slice(1)}</div>
                        <div className="slot-list">
                        {groupedAll[group].slice(0, visibleCounts[group]).map((s, idx) => {
                            const available = selectedDay ? isSlotAvailable(selectedDay, s.label) : false;
                            return (
                            <button
                                key={idx}
                                className={`slot-item ${!available ? "disabled" : ""} ${
                                selectedSlot === s.label ? "selected" : ""
                                }`}
                                onClick={() => available && setSelectedSlot(s.label)}
                                disabled={!available}
                            >
                                <span className="clock">{CLOCK_SVG}</span>
                                <span className="slot-text">{s.label}</span>
                            </button>
                            );
                        })}
                        </div>
                        {visibleCounts[group] < groupedAll[group].length && (
                        <button className="load-more" onClick={() => onLoadMore(group)}>
                            Load More
                        </button>
                        )}
                    </div>
                    ))}
                </div>
                </div>
            )}

            <div className="next-row">
                <button className="next-btn" disabled={!selectedSlot} onClick={handleNext}>
                Next →
                </button>
            </div>
            </div>
            <div className="right-col">
            {/* Doctor Info Sidebar */}
            <div className="slot-doctor-section">
                <h3 className="doctor-summary-title">Selected Doctor</h3>
                    <div className="doctor-summary-card">
                        <div className="doctor-summary-avatar">
                            <UserIcon size={48} color="#94A3B8" />
                        </div>
                        <h4 className="doctor-summary-name">{doctor.name}</h4>
                            <p className="doctor-summary-specialty">{doctor.specialty}</p>
                        <div className="doctor-summary-rating">
                            <StarIcon size={16} />
                        <span>{doctor.rating}</span>
                        <span className="rating-reviews">({doctor.reviewCount} reviews)</span>
                        </div>
                        <div className="doctor-summary-details">
                        <div className="summary-detail">
                            <BuildingIcon size={14} color="#64748B" />
                            <span>doctor.experience years experience</span>
                        </div>
                        <div className="summary-detail">
                            <BuildingIcon size={14} color="#64748B" />
                            <span>{doctor.location}</span>
                        </div>
                        <div className="summary-detail">
                            <span className="fee-label">R</span>
                            <span>{doctor.consultationFee}</span>
                        </div>
                        </div>
                        <span className={`doctor-availability ${"today" === "today" ? "today" : "other"}`}>
                        {"today" === "today" ? "Available Today" : "Available Soon"}
                        </span>
                    </div>
                </div>
            </div>
        </div>
      </div>
      </div>
      </div>
    );
}
