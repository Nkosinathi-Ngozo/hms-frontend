import React from "react";

import { AddressProvider, useAddress } from "./AddressContext";
import { LogsProvider, useLogs } from "./LogsContext";
import { PatientProvider, usePatients } from "./PatientContext";
import { ProfileStatusProvider, useProfileStatus } from "./ProfileStatusContext";
import { ReceptionistProvider, useReceptionist } from "./ReceptionistContext";
import { UserProvider, useUser } from "./UserContext";
import { SpecialtiesProvider, useSpecialties } from "./SpecialtiesContext";
import { WorkspacesProvider, useWorkspaces } from "./WorkspacesContext";
import { AppointmentProvider, useAppointments } from "./AppointmentContext";

import * as Models from "@/contexts/Entities";

export interface DataContextType {
  /* ---------------- ADDRESS ---------------- */
  address: Models.IAddress[];
  createAddress: (address: Omit<Models.IAddress, "id">) => Promise<{ api_key: string } | null>;
  updateAddress: (id: string, address: Partial<Models.IAddress>) => Promise<void>;

  /* ---------------- SPECIALTIES ---------------- */
  specialties: Models.ISpecialty[];
  fetchSpecialties: () => Promise<void>;


  /* ---------------- WORKSPACES ---------------- */
  workspaces: Models.IWorkspace[];
  fetchWorkspaces: () => Promise<void>;
  getWorkspace: (id: string) => Promise<Models.IWorkspace>;
  createWorkspace: (data: Models.IWorkspaceCreate) => Promise<Models.IWorkspace>;
  updateWorkspace: (id: string, data: Models.IWorkspaceUpdate) => Promise<Models.IWorkspace>;
  deleteWorkspace: (id: string) => Promise<void>;

  /* ---------------- LOGS ---------------- */
  logs: string[];
  currentLogFile: string;
  setLogFile: (file: string) => void;
  fetchLogs: (file?: string) => Promise<void>;
  clearLogs: () => void;

  /* ---------------- PATIENTS ---------------- */
  patientLoading: boolean;
  patients: any[];
  selectedPatient: any | null;
  fetchPatients: () => Promise<void>;
  getPatientById: (id: string) => Promise<any>;
  createPatient: (data: Models.IPatientCreate) => Promise<any>;
  updatePatient: (id: string, data: Models.IPatientUpdate) => Promise<any>;
  deletePatient: (id: string) => Promise<any>;
  publicRegisterPatient: (data: Models.IPatientCreate) => Promise<any>;
  requestPatientPasswordReset: (email: string) => Promise<any>;
  resetPatientPassword: (token: string, password: string) => Promise<any>;

  /* ---------------- PROFILE STATUS ---------------- */
  profileStatusLoading: boolean;
  profileStatuses: any[];
  fetchProfileStatuses: () => Promise<void>;
  createProfileStatus: (data: any) => Promise<any>;
  updateProfileStatus: (id: number, data: any) => Promise<any>;
  deleteProfileStatus: (id: number) => Promise<any>;

  /* ---------------- RECEPTIONIST ---------------- */
  receptionistLoading: boolean;
  receptionistProfile: any | null;
  updateReceptionistProfile: (data: any) => Promise<any>;

  /* ---------------- USERS ---------------- */
  usersLoading: boolean;
  users: any[];
  doctors: any[];
  receptionists: any[];
  myProfile: any | null;
  fetchUsers: () => Promise<void>;
  fetchMyProfile: () => Promise<any>;
  createReceptionist: (data: any) => Promise<any>;
  createDoctor: (data: any) => Promise<{success?: boolean, fullData: any}>;
  updateReceptionist: (id: number, data: any) => Promise<any>;
  updateDoctor: (id: number, data: any) => Promise<any>;
  changePassword: (data: any) => Promise<any>;
  deleteUser: (id: number) => Promise<any>;
  requestPasswordReset: (data: any) => Promise<any>;
  resetPassword: (data: any) => Promise<any>;

  /* ---------------- APPOINTMENTS ---------------- */
  appointmentLoading: boolean;
  appointments: Models.IAppointment[];
  selectedAppointment: Models.IAppointment | null;
  fetchAppointments: (day?: string) => Promise<void>;
  getAppointmentById: (id: number) => Promise<Models.IAppointment | null>;
  createAppointment: (data: Models.IAppointmentCreate) => Promise<Models.IAppointment>;
  updateAppointment: (id: number, data: Models.IAppointmentUpdate) => Promise<Models.IAppointment>;
  deleteAppointment: (id: number) => Promise<void>;
}

const DataContext = React.createContext<DataContextType | undefined>(undefined);

export const AppDataProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AddressProvider>
    <SpecialtiesProvider>
      <WorkspacesProvider>
        <LogsProvider>
          <PatientProvider>
            <ProfileStatusProvider>
              <ReceptionistProvider>
                <UserProvider>
                  <AppointmentProvider>
                    <DataContextBridge>{children}</DataContextBridge>
                  </AppointmentProvider>
                </UserProvider>
              </ReceptionistProvider>
            </ProfileStatusProvider>
          </PatientProvider>
        </LogsProvider>
      </WorkspacesProvider>
    </SpecialtiesProvider>
  </AddressProvider>
);

const DataContextBridge: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const addressCtx = useAddress();
  const specialtiesCtx = useSpecialties();
  const workspacesCtx = useWorkspaces();
  const logsCtx = useLogs();
  const patientsCtx = usePatients();
  const profileStatusCtx = useProfileStatus();
  const receptionistCtx = useReceptionist();
  const usersCtx = useUser();
  const appointmentsCtx = useAppointments();

  const contextValue: DataContextType = {
    /* ---------------- ADDRESS ---------------- */
    address: addressCtx.address,
    createAddress: addressCtx.createAddress,
    updateAddress: addressCtx.updateAddress,

    /* ---------------- SPECIALTIES ---------------- */
    specialties: specialtiesCtx.specialties,
    fetchSpecialties: specialtiesCtx.fetchSpecialties,

    /* ---------------- WORKSPACES ---------------- */
    workspaces: workspacesCtx.workspaces,
    fetchWorkspaces: workspacesCtx.fetchWorkspaces,
    getWorkspace: workspacesCtx.getWorkspace,
    createWorkspace: workspacesCtx.createWorkspace,
    updateWorkspace: workspacesCtx.updateWorkspace,
    deleteWorkspace: workspacesCtx.deleteWorkspace,

    /* ---------------- LOGS ---------------- */
    logs: logsCtx.logs,
    currentLogFile: logsCtx.currentLogFile,
    setLogFile: logsCtx.setLogFile,
    fetchLogs: logsCtx.fetchLogs,
    clearLogs: logsCtx.clearLogs,

    /* ---------------- PATIENTS ---------------- */
    patientLoading: patientsCtx.loading,
    patients: patientsCtx.patients,
    selectedPatient: patientsCtx.selectedPatient,
    fetchPatients: patientsCtx.fetchPatients,
    getPatientById: patientsCtx.getPatientById,
    createPatient: patientsCtx.createPatient,
    updatePatient: patientsCtx.updatePatient,
    deletePatient: patientsCtx.deletePatient,
    publicRegisterPatient: patientsCtx.publicRegister,
    requestPatientPasswordReset: patientsCtx.requestPasswordReset,
    resetPatientPassword: patientsCtx.resetPassword,

    /* ---------------- PROFILE STATUS ---------------- */
    profileStatusLoading: profileStatusCtx.loading,
    profileStatuses: profileStatusCtx.statuses,
    fetchProfileStatuses: profileStatusCtx.fetchStatuses,
    createProfileStatus: profileStatusCtx.createStatus,
    updateProfileStatus: profileStatusCtx.updateStatus,
    deleteProfileStatus: profileStatusCtx.deleteStatus,

    /* ---------------- RECEPTIONIST ---------------- */
    receptionistLoading: receptionistCtx.loading,
    receptionistProfile: receptionistCtx.profile,
    updateReceptionistProfile: receptionistCtx.updateReceptionistProfile,

    /* ---------------- USERS ---------------- */
    usersLoading: usersCtx.loading,
    users: usersCtx.users,
    doctors: usersCtx.doctors,
    receptionists: usersCtx.receptionists,
    myProfile: usersCtx.profile,
    fetchUsers: usersCtx.fetchUsers,
    fetchMyProfile: usersCtx.fetchMyProfile,
    createReceptionist: usersCtx.createReceptionist,
    createDoctor: usersCtx.createDoctor,
    updateReceptionist: usersCtx.updateReceptionist,
    updateDoctor: usersCtx.updateDoctor,
    changePassword: usersCtx.changePassword,
    deleteUser: usersCtx.deleteUser,
    requestPasswordReset: usersCtx.requestPasswordReset,
    resetPassword: usersCtx.resetPassword,

    /* ---------------- APPOINTMENTS ---------------- */
    appointmentLoading: appointmentsCtx.loading,
    appointments: appointmentsCtx.appointments,
    selectedAppointment: appointmentsCtx.selectedAppointment,
    fetchAppointments: appointmentsCtx.fetchAppointments,
    getAppointmentById: appointmentsCtx.getAppointmentById,
    createAppointment: appointmentsCtx.createAppointment,
    updateAppointment: appointmentsCtx.updateAppointment,
    deleteAppointment: appointmentsCtx.deleteAppointment,
  };

  return <DataContext.Provider value={contextValue}>{children}</DataContext.Provider>;
};

export const useData = () => {
  const ctx = React.useContext(DataContext);
  if (!ctx) throw new Error("useData must be used within AppDataProvider");
  return ctx;
};
