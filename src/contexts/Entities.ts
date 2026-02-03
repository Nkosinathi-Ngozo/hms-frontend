export interface ICity {
  id: number;
  name: string;
}

export interface IAddress {
    id: string;
    address: string;
    city: string;
    state: string;
    country: string;
    pincode: string;
    owner_id: string;
    owner_type: string;
  }
  
  export type UserRole = "admin" | "doctor" | "patient" | "receptionist" | "owner";
  export type WorkspaceRole = "owner" | "member";
  
  export interface IUser {
    id: number;
    email: string;
    password: string;
    role: UserRole;
    photo?: string | null;
    resetToken?: string | null;
    resetTokenExpiry?: string | null;
    doctor?: IDoctor | null;
    receptionist?: IReceptionist | null;
    patient?: IPatient | null;
    owned_workspaces?: IWorkspace[];
    workspaces?: IUserWorkspace[];
  }

  // src/types/patient.ts

  export type BloodGroup = "A+" | "A-" | "B+" | "B-" | "AB+" | "AB-" | "O+" | "O-";

  
  // export interface IPatient {
  //   id: string;
  //   first_name: string;
  //   last_name: string;
  //   mobile_number: string;
  //   email: string;
  //   password: string;
  //   role: string;
  //   reset_token?: string | null;
  //   reset_token_expiry?: string | null;
  //   user_id?: number | null;
  //   patient_number: string;
  //   id_number?: string | null;
  //   date_of_birth?: string | null;
  //   blood_group?: string | null;
  //   workspace_id: string;
  //   user?: IUser | null;
  //   appointments?: IAppointment[];
  //   workspace?: IWorkspace;
  // }

  export interface IPatient {
    firstName?: string;
    lastName?: string;
    mobileNumber?: string;   // SA format: +27XXXXXXXXX or 0XXXXXXXXX
    email?: string;
    idNumber?: string;       // 13-digit SA ID
    dateOfBirth?: string;    // ISO date: YYYY-MM-DD
    bloodGroup?: BloodGroup;
  }
  

  export interface IPatientCreate extends IPatient {
    password: string;
    workspaceId?: string; // UUID
  }
  
  export interface IPatientPublicRegister {
    firstName: string;
    lastName: string;
    mobileNumber: string;
    email: string;
    password: string;
  }
  
  export interface IPatientUpdate {
    firstName?: string;
    lastName?: string;
    mobileNumber?: string;
    email?: string;
    idNumber?: string;
    dateOfBirth?: string;
    bloodGroup?: BloodGroup;
    password?: string;
  }

  export interface IPatientResponse extends IPatient {
    id: string;             // UUID
    patientNumber: string;  // PTYYYYMMDDXX
    role: "patient";
    workspaceId: string;    // UUID
  }
  
  
  export interface IProfileStatus {
    id: number;
    status: string;
    doctor?: IDoctor[];
  }
  
  export interface IReceptionist {
    id: number;
    full_name: string;
    date_of_birth?: string | null;
    salary: number;
    phone_number: string;
    address?: string | null;
    user_id: number;
    user?: IUser;
  }
  
  export interface ISpecialty {
    label: string;
    code: string;
    parent?: string;
    type: string;
  }

  
  export interface ISpecialtyCreate {
    name: string;
    description?: string;
  }
  
  export interface ISpecialtyUpdate {
    name?: string;
    description?: string;
  }
  
  export interface IDoctor {
    id: number;
    full_name: string;
    email: string;
    password: string;
    address?: string | null;
    phone_number: string;
    examination_price: number;
    user_id: number;
    specialty_id: number;
    profile_status_id?: number | null;
    workspace_id: string;
    user?: IUser;
    specialty?: ISpecialty;
    appointments?: IAppointment[];
    profile_status?: IProfileStatus | null;
    workspace?: IWorkspace;
  }

  export interface IDoctorCreate {
    full_name: string;
    email: string;
    password: string;
    address?: string | null;
    phone_number: string;
    examination_price?: number;
    specialtyId?: string;
    workspaceId?: string;
  }
  
  export interface IAppointment {
    id: number;
    date: string;
    patient_id?: string | null;
    doctor_id: number;
    specialty_id: number;
    workspace_id: string;
    patient?: IPatient | null;
    doctor?: IDoctor;
    specialty?: ISpecialty;
    workspace?: IWorkspace;
  }
  
  export interface IUserWorkspace {
    user_id: number;
    workspace_id: string;
    role: WorkspaceRole;
    user?: IUser;
    workspace?: IWorkspace;
  }
  
  export interface IWorkspace {
    id: string;
    name: string;
    description?: string | null;
    owner_id: number;
    owner?: IUser;
    created_at?: string;
    updated_at?: string;
    users?: IUserWorkspace[];
    doctors?: IDoctor[];
    patients?: IPatient[];
    appointments?: IAppointment[];
  }
  
  export interface IWorkspaceCreate {
    name: string;
    description?: string;
  }
  
  export interface IWorkspaceUpdate {
    name?: string;
    description?: string;
  }
  
  export interface IAppointmentCreate {
    date: string;
    patient_id: string;
    doctor_id: number;
    specialty_id: number;
    workspace_id: string;
  }
  
  export interface IAppointmentUpdate {
    date?: string;
    patient_id?: string;
    doctor_id?: number;
    specialty_id?: number;
    workspace_id?: string;
  }
  