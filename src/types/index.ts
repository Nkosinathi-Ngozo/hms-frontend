export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  experience: number;
  rating: number;
  reviewCount: number;
  consultationFee: number;
  address: string;
  location: string;
  availability: 'today' | 'tomorrow' | 'this-week';
  consultationType: ('walk-in' | 'video' | 'audio')[];
  gender: 'male' | 'female';
  image?: string;
}

export interface TimeSlot {
  id: string;
  time: string;
  available: boolean;
  period: 'morning' | 'afternoon' | 'evening';
}

export interface DaySlots {
  date: Date;
  dayName: string;
  dayNumber: number;
  slots: TimeSlot[];
}

export interface PatientInfo {
  firstName: string;
  lastName: string;
  phone: string;
  email: string;
  paymentType: 'cash' | 'medical-aid';
  medicalAidId?: string;
}

export interface BookingState {
  doctor: Doctor | null;
  selectedDate: Date | null;
  selectedSlot: TimeSlot | null;
  patientInfo: PatientInfo | null;
}

export interface FilterState {
  gender: string[];
  location: string;
  locationQuery: string;
  feeRange: [number, number];
  specialties: string[]; 
  rating: number;
  consultationType: string[];
  searchQuery: string;
  availability?: string;
  experience?: string;
}