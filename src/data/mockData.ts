import type { Doctor, TimeSlot, DaySlots } from '../types/index';

export const specialties = [
  'General Practice',
  'Cardiology',
  'Dermatology',
  'Orthopedics',
  'Pediatrics',
  'Gynecology',
  'Neurology',
  'Ophthalmology',
  'Psychiatry',
  'Urology',
  'ENT',
  'Dentistry',
];

export const locations = [
  'Johannesburg',
  'Pretoria',
  'Cape Town',
  'Durban',
  'Bloemfontein',
  'Port Elizabeth',
];

export const mockDoctors: Doctor[] = [
  {
    id: '1',
    name: 'Dr. John Doe',
    specialty: 'Cardiology',
    location: 'Pretoria',
    address: '521 Jacqueline drive Garsfontein, Pretoria, South Africa 0081',
    consultationFee: 1500,
    rating: 4.5,
    reviewCount: 35,
    experience: 20,
    gender: 'male',
    availability: 'today',
    consultationType: ['walk-in', 'video'],
  },
  {
    id: '2',
    name: 'Dr. Sofia Brient',
    specialty: 'Medical Aesthetics',
    location: 'Johannesburg',
    address: '123 Main Street, Sandton, Johannesburg 2196',
    consultationFee: 1200,
    rating: 4.8,
    reviewCount: 52,
    experience: 15,
    gender: 'female',
    availability: 'today',
    consultationType: ['walk-in', 'video', 'audio'],
  },
  {
    id: '3',
    name: 'Dr. Johny Rita',
    specialty: 'Dermatology',
    location: 'Cape Town',
    address: '456 Beach Road, Sea Point, Cape Town 8005',
    consultationFee: 1800,
    rating: 4.3,
    reviewCount: 28,
    experience: 12,
    gender: 'male',
    availability: 'tomorrow',
    consultationType: ['walk-in', 'audio'],
  },
  {
    id: '4',
    name: 'Dr. Deborah Angel',
    specialty: 'Pediatrics',
    location: 'Durban',
    address: '789 Marine Parade, Durban North 4051',
    consultationFee: 1000,
    rating: 4.9,
    reviewCount: 78,
    experience: 18,
    gender: 'female',
    availability: 'today',
    consultationType: ['walk-in', 'video', 'audio'],
  },
  {
    id: '5',
    name: 'Dr. Michael Chen',
    specialty: 'Orthopedics',
    location: 'Pretoria',
    address: '321 University Road, Hatfield, Pretoria 0028',
    consultationFee: 2000,
    rating: 4.6,
    reviewCount: 45,
    experience: 22,
    gender: 'male',
    availability: 'this-week',
    consultationType: ['walk-in'],
  },
  {
    id: '6',
    name: 'Dr. Sarah Williams',
    specialty: 'Gynecology',
    location: 'Johannesburg',
    address: '555 Oxford Road, Rosebank, Johannesburg 2196',
    consultationFee: 1600,
    rating: 4.7,
    reviewCount: 62,
    experience: 16,
    gender: 'female',
    availability: 'today',
    consultationType: ['walk-in', 'video'],
  },
];

export const generateTimeSlots = (): TimeSlot[] => {
  const morningSlots: TimeSlot[] = [
    { id: 'm1', time: '09:00 - 09:30', period: 'morning', available: true },
    { id: 'm2', time: '09:30 - 10:00', period: 'morning', available: true },
    { id: 'm3', time: '10:00 - 10:30', period: 'morning', available: false },
    { id: 'm4', time: '10:30 - 11:00', period: 'morning', available: true },
    { id: 'm5', time: '11:00 - 11:30', period: 'morning', available: true },
  ];

  const afternoonSlots: TimeSlot[] = [
    { id: 'a1', time: '12:00 - 12:30', period: 'afternoon', available: true },
    { id: 'a2', time: '12:30 - 13:00', period: 'afternoon', available: false },
    { id: 'a3', time: '13:00 - 13:30', period: 'afternoon', available: true },
    { id: 'a4', time: '14:00 - 14:30', period: 'afternoon', available: true },
    { id: 'a5', time: '14:30 - 15:00', period: 'afternoon', available: true },
  ];

  const eveningSlots: TimeSlot[] = [
    { id: 'e1', time: '15:00 - 15:30', period: 'evening', available: true },
    { id: 'e2', time: '15:30 - 16:00', period: 'evening', available: true },
    { id: 'e3', time: '16:00 - 16:30', period: 'evening', available: false },
    { id: 'e4', time: '16:30 - 17:00', period: 'evening', available: true },
  ];

  return [...morningSlots, ...afternoonSlots, ...eveningSlots];
};

export const generateWeekSlots = (startDate: Date): DaySlots[] => {
  const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
  const weekSlots: DaySlots[] = [];

  for (let i = 0; i < 7; i++) {
    const date = new Date(startDate);
    date.setDate(startDate.getDate() + i);
    
    weekSlots.push({
      date,
      dayName: days[date.getDay()],
      dayNumber: date.getDate(),
      slots: generateTimeSlots(),
    });
  }

  return weekSlots;
};