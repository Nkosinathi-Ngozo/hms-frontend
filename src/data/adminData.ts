// Local storage keys
export const ADMIN_STORAGE_KEYS = {
  DOCTORS: 'admin_doctors',
  SPECIALIZATIONS: 'admin_specializations',
  PATIENTS: 'admin_patients',
  STAFF: 'admin_staff',
  IS_LOGGED_IN: 'admin_logged_in',
  USERS: 'admin_users',
};


// Types
export interface Doctor {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  email: string;
  phone: string;
  primarySpecialization: string;
  secondarySpecialization?: string;
  licenseNumber: string;
  licenseExpiry: string;
  qualifications: string;
  experience: string;
  education: string;
  username: string;
  status: 'Active' | 'Inactive' | 'On Leave';
  patients: number;
  avatar?: string;
  permissions: {
    patientRecords: boolean;
    prescriptions: boolean;
    billing: boolean;
    reports: boolean;
  };
  notifications: {
    appointments: boolean;
    patientUpdates: boolean;
    system: boolean;
  };
}

export interface Specialization {
  id: string;
  name: string;
  description: string;
  department: string;
  doctorCount: number;
  status: 'Active' | 'Inactive';
}

export interface Patient {
  id: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  maritalStatus: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  email: string;
  phone: string;
  alternativePhone?: string;
  preferredContactMethod: 'phone' | 'email' | 'sms';
  emergencyContactName: string;
  emergencyContactRelationship: string;
  emergencyContactPhone: string;
  emergencyContactEmail?: string;
  profilePhoto?: string;
  bloodType?: string;
  allergies?: string;
  currentMedications?: string;
  medicalHistory?: string;
  insuranceProvider?: string;
  policyNumber?: string;
  groupNumber?: string;
  primaryInsuredName?: string;
  username: string;
  tempPassword: string;
  requirePasswordChange: boolean;
  status: 'Active' | 'Inactive';
  condition?: string;
  assignedDoctor?: string;
  lastVisit?: string;
  createdAt: string;
}

export interface Staff {
  id: string;
  firstName: string;
  lastName: string;
  dateOfBirth: string;
  gender: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  email: string;
  phone: string;
  profilePhoto?: string;
  department: string;
  role: 'Administrator' | 'Manager' | 'Doctor' | 'Nurse' | 'Receptionist' | 'Staff';
  jobTitle: string;
  employeeId: string;
  joinedDate: string;
  username: string;
  tempPassword: string;
  requirePasswordChange: boolean;
  status: 'Active' | 'Inactive' | 'On Leave';
  permissions: {
    patients: { view: boolean; add: boolean; edit: boolean; delete: boolean };
    appointments: { view: boolean; add: boolean; edit: boolean; delete: boolean };
    prescriptions: { view: boolean; add: boolean; edit: boolean; delete: boolean };
    billing: { view: boolean; add: boolean; edit: boolean; delete: boolean };
  };
  accountSettings: {
    forcePasswordChange: boolean;
    twoFactorEnabled: boolean;
    accountActive: boolean;
  };
}


export interface User {
  id: string;
  username: string;
  email: string;
  password: string;
  role: 'patient' | 'staff' | 'doctor';
  requirePasswordChange: boolean;
  linkedId: string; // patient/staff/doctor ID
}


// Initial mock data
export const initialDoctors: Doctor[] = [
  {
    id: '1',
    firstName: 'Sarah',
    lastName: 'Johnson',
    dateOfBirth: '1985-03-15',
    gender: 'Female',
    address: '123 Medical Center Dr',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    email: 'sarah.johnson@medixpro.com',
    phone: '+1 (555) 123-4567',
    primarySpecialization: 'Cardiology',
    licenseNumber: 'MD-NY-12345',
    licenseExpiry: '2027-03-15',
    qualifications: 'MD, PhD',
    experience: '8',
    education: 'Harvard Medical School',
    username: 'sjohnson',
    status: 'Active',
    patients: 120,
    permissions: { patientRecords: true, prescriptions: true, billing: false, reports: true },
    notifications: { appointments: true, patientUpdates: true, system: true },
  },
  {
    id: '2',
    firstName: 'Michael',
    lastName: 'Chen',
    dateOfBirth: '1978-07-22',
    gender: 'Male',
    address: '456 Healthcare Blvd',
    city: 'Los Angeles',
    state: 'CA',
    zipCode: '90001',
    email: 'michael.chen@medixpro.com',
    phone: '+1 (555) 234-5678',
    primarySpecialization: 'Neurology',
    licenseNumber: 'MD-CA-67890',
    licenseExpiry: '2026-11-20',
    qualifications: 'MD, FAAN',
    experience: '12',
    education: 'Stanford Medical School',
    username: 'mchen',
    status: 'Active',
    patients: 85,
    permissions: { patientRecords: true, prescriptions: true, billing: true, reports: true },
    notifications: { appointments: true, patientUpdates: true, system: true },
  },
  {
    id: '4',
    firstName: 'James',
    lastName: 'Wilson',
    dateOfBirth: '1975-05-12',
    gender: 'Male',
    address: '321 Hospital St',
    city: 'Houston',
    state: 'TX',
    zipCode: '77001',
    email: 'james.wilson@medixpro.com',
    phone: '+1 (555) 456-7890',
    primarySpecialization: 'Orthopedics',
    licenseNumber: 'MD-TX-22222',
    licenseExpiry: '2028-02-14',
    qualifications: 'MD, FAAOS',
    experience: '15',
    education: 'Baylor College of Medicine',
    username: 'jwilson',
    status: 'Active',
    patients: 95,
    permissions: { patientRecords: true, prescriptions: true, billing: true, reports: true },
    notifications: { appointments: true, patientUpdates: false, system: true },
  },
  {
    id: '5',
    firstName: 'Emily',
    lastName: 'Rodriguez',
    dateOfBirth: '1988-09-25',
    gender: 'Female',
    address: '654 Care Ave',
    city: 'Miami',
    state: 'FL',
    zipCode: '33101',
    email: 'emily.rodriguez@medixpro.com',
    phone: '+1 (555) 567-8901',
    primarySpecialization: 'Dermatology',
    licenseNumber: 'MD-FL-33333',
    licenseExpiry: '2027-06-18',
    qualifications: 'MD, FAAD',
    experience: '7',
    education: 'University of Miami',
    username: 'erodriguez',
    status: 'Active',
    patients: 110,
    permissions: { patientRecords: true, prescriptions: true, billing: false, reports: true },
    notifications: { appointments: true, patientUpdates: true, system: true },
  },

];

export const initialSpecializations: Specialization[] = [
  { id: '1', name: 'Cardiology', description: 'Diagnosis and treatment of heart disorders', department: 'Internal Medicine', doctorCount: 5, status: 'Active' },
  { id: '2', name: 'Neurology', description: 'Diagnosis and treatment of disorders of the nervous system', department: 'Neuroscience', doctorCount: 3, status: 'Active' },
  { id: '4', name: 'Orthopedics', description: 'Treatment of the musculoskeletal system', department: 'Surgery', doctorCount: 4, status: 'Active' },
  { id: '5', name: 'Dermatology', description: 'Diagnosis and treatment of skin disorders', department: 'Skin Health', doctorCount: 2, status: 'Active' },
  ];

  export const initialPatients: Patient[] = [
  {
    id: '1',
    firstName: 'John',
    lastName: 'Smith',
    dateOfBirth: '1979-05-15',
    gender: 'Male',
    maritalStatus: 'Married',
    address: '123 Main St',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    email: 'john.smith@email.com',
    phone: '+1 (555) 111-2222',
    preferredContactMethod: 'phone',
    emergencyContactName: 'Jane Smith',
    emergencyContactRelationship: 'Spouse',
    emergencyContactPhone: '+1 (555) 111-3333',
    username: 'jsmith',
    tempPassword: '',
    requirePasswordChange: false,
    status: 'Active',
    condition: 'Hypertension',
    assignedDoctor: 'Dr. Sarah Johnson',
    lastVisit: '2023-06-15',
    createdAt: '2023-01-10',
  },
  {
    id: '2',
    firstName: 'Emily',
    lastName: 'Davis',
    dateOfBirth: '1992-08-22',
    gender: 'Female',
    maritalStatus: 'Single',
    address: '456 Oak Ave',
    city: 'Los Angeles',
    state: 'CA',
    zipCode: '90001',
    email: 'emily.davis@email.com',
    phone: '+1 (555) 222-3333',
    preferredContactMethod: 'email',
    emergencyContactName: 'Mark Davis',
    emergencyContactRelationship: 'Father',
    emergencyContactPhone: '+1 (555) 222-4444',
    username: 'edavis',
    tempPassword: '',
    requirePasswordChange: false,
    status: 'Active',
    condition: 'Diabetes Type 2',
    assignedDoctor: 'Dr. Michael Chen',
    lastVisit: '2023-07-02',
    createdAt: '2023-02-15',
  },
];

export const initialStaff: Staff[] = [
  {
    id: '1',
    firstName: 'Sarah',
    lastName: 'Johnson',
    dateOfBirth: '1985-03-15',
    gender: 'Female',
    address: '123 Staff Ave',
    city: 'New York',
    state: 'NY',
    zipCode: '10001',
    email: 'sarah.j@clinic.com',
    phone: '555-0101',
    department: 'Medical',
    role: 'Doctor',
    jobTitle: 'Cardiologist',
    employeeId: 'EMP-001',
    joinedDate: '2012-05-15',
    username: 'sarahj',
    tempPassword: '',
    requirePasswordChange: false,
    status: 'Active',
    permissions: {
      patients: { view: true, add: true, edit: true, delete: false },
      appointments: { view: true, add: true, edit: true, delete: false },
      prescriptions: { view: true, add: true, edit: true, delete: false },
      billing: { view: true, add: false, edit: false, delete: false },
    },
    accountSettings: {
      forcePasswordChange: false,
      twoFactorEnabled: false,
      accountActive: true,
    },
  },
    {
    id: '2',
    firstName: 'Michael',
    lastName: 'Chen',
    dateOfBirth: '1978-07-22',
    gender: 'Male',
    address: '456 Medical Blvd',
    city: 'Los Angeles',
    state: 'CA',
    zipCode: '90001',
    email: 'michael.c@clinic.com',
    phone: '555-0102',
    department: 'Medical',
    role: 'Doctor',
    jobTitle: 'Neurologist',
    employeeId: 'EMP-002',
    joinedDate: '2015-06-22',
    username: 'michaelc',
    tempPassword: '',
    requirePasswordChange: false,
    status: 'Active',
    permissions: {
      patients: { view: true, add: true, edit: true, delete: false },
      appointments: { view: true, add: true, edit: true, delete: false },
      prescriptions: { view: true, add: true, edit: true, delete: false },
      billing: { view: true, add: false, edit: false, delete: false },
    },
    accountSettings: {
      forcePasswordChange: false,
      twoFactorEnabled: false,
      accountActive: true,
    },
  },
];

// Helper functions
export const getDoctors = (): Doctor[] => {
  const stored = localStorage.getItem(ADMIN_STORAGE_KEYS.DOCTORS);
  if (stored) return JSON.parse(stored);
  localStorage.setItem(ADMIN_STORAGE_KEYS.DOCTORS, JSON.stringify(initialDoctors));
  return initialDoctors;
};

export const saveDoctors = (doctors: Doctor[]) => {
  localStorage.setItem(ADMIN_STORAGE_KEYS.DOCTORS, JSON.stringify(doctors));
};

export const getSpecializations = (): Specialization[] => {
  const stored = localStorage.getItem(ADMIN_STORAGE_KEYS.SPECIALIZATIONS);
  if (stored) return JSON.parse(stored);
  localStorage.setItem(ADMIN_STORAGE_KEYS.SPECIALIZATIONS, JSON.stringify(initialSpecializations));
  return initialSpecializations;
};

export const saveSpecializations = (specs: Specialization[]) => {
  localStorage.setItem(ADMIN_STORAGE_KEYS.SPECIALIZATIONS, JSON.stringify(specs));
};

export const getPatients = (): Patient[] => {
  const stored = localStorage.getItem(ADMIN_STORAGE_KEYS.PATIENTS);
  if (stored) return JSON.parse(stored);
  localStorage.setItem(ADMIN_STORAGE_KEYS.PATIENTS, JSON.stringify(initialPatients));
  return initialPatients;
};

export const savePatients = (patients: Patient[]) => {
  localStorage.setItem(ADMIN_STORAGE_KEYS.PATIENTS, JSON.stringify(patients));
};

export const getStaff = (): Staff[] => {
  const stored = localStorage.getItem(ADMIN_STORAGE_KEYS.STAFF);
  if (stored) return JSON.parse(stored);
  localStorage.setItem(ADMIN_STORAGE_KEYS.STAFF, JSON.stringify(initialStaff));
  return initialStaff;
};

export const saveStaff = (staff: Staff[]) => {
  localStorage.setItem(ADMIN_STORAGE_KEYS.STAFF, JSON.stringify(staff));
};

export const getUsers = (): User[] => {
  const stored = localStorage.getItem(ADMIN_STORAGE_KEYS.USERS);
  if (stored) return JSON.parse(stored);
  return [];
};

export const saveUsers = (users: User[]) => {
  localStorage.setItem(ADMIN_STORAGE_KEYS.USERS, JSON.stringify(users));
};

export const createUser = (user: Omit<User, 'id'>): User => {
  const users = getUsers();
  const newUser: User = {
    ...user,
    id: Date.now().toString(),
  };
  saveUsers([...users, newUser]);
  return newUser;
};

export const validateUserLogin = (username: string, password: string): User | null => {
  const users = getUsers();
  return users.find(u => u.username === username && u.password === password) || null;
};

export const updateUserPassword = (userId: string, newPassword: string) => {
  const users = getUsers();
  const updatedUsers = users.map(u => 
    u.id === userId 
      ? { ...u, password: newPassword, requirePasswordChange: false }
      : u
  );
  saveUsers(updatedUsers);
};

export const isAdminLoggedIn = (): boolean => {
  return localStorage.getItem(ADMIN_STORAGE_KEYS.IS_LOGGED_IN) === 'true';
};

export const setAdminLoggedIn = (value: boolean) => {
  localStorage.setItem(ADMIN_STORAGE_KEYS.IS_LOGGED_IN, value.toString());
};

