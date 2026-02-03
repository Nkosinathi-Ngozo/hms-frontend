import { createContext, useContext, useEffect, useState } from "react";
import API from "@/utils/api";
import { useAuth } from "./AuthContext";
import * as Models from "@/contexts/Entities";

interface PatientContextType {
  loading: boolean;
  patients: any[];
  selectedPatient: any | null;

  // Fetch
  fetchPatients: () => Promise<void>;
  getPatientById: (id: string) => Promise<any>;

  // CRUD
  createPatient: (data: Models.IPatientCreate) => Promise<any>;
  updatePatient: (id: string, data: Models.IPatientUpdate) => Promise<any>;
  deletePatient: (id: string) => Promise<any>;

  // Public register
  publicRegister: (data: Models.IPatientCreate) => Promise<any>;

  // Password reset
  requestPasswordReset: (email: string) => Promise<any>;
  resetPassword: (token: string, password: string) => Promise<any>;
}

const PatientContext = createContext<PatientContextType | undefined>(undefined);

export const usePatients = () => {
  const ctx = useContext(PatientContext);
  if (!ctx) throw new Error("usePatients must be used inside PatientProvider");
  return ctx;
};

export const PatientProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [patients, setPatients] = useState<Models.IPatientResponse[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<any | null>(null);
  const { user } = useAuth();

useEffect(() => {
    if (user) {
        fetchPatients()
    }
}, [user]);

  const fetchPatients = async () => {
    try {
      setLoading(true);
      const res = await API.get("/patients");
      if (res.data.success) setPatients(res.data.patients || res.data);
    } finally {
      setLoading(false);
    }
  };

  const getPatientById = async (id: string) => {
    try {
      setLoading(true);
      const res = await API.get(`/patients/${id}`);
      if (res.data.success) setSelectedPatient(res.data.patient);
      return res.data;
    } finally {
      setLoading(false);
    }
  };

  const createPatient = async (data: any) => {
    const res = await API.post("/patients", data);
    return res.data;
  };

  // ❗ This calls /createPatient (public register)
  const publicRegister = async (data: any) => {
    const res = await API.post("/createPatient", data);
    return res.data;
  };

  const updatePatient = async (id: string, data: any) => {
    const res = await API.patch(`/patients/${id}`, data);
    return res.data;
  };

  const deletePatient = async (id: string) => {
    const res = await API.delete(`/patients/${id}`);
    return res.data;
  };

  const requestPasswordReset = async (email: string) => {
    const res = await API.post("/patients/request-password-reset", { email });
    return res.data;
  };

  const resetPassword = async (token: string, password: string) => {
    const res = await API.post("/patients/reset-password", { token, password });
    return res.data;
  };

  return (
    <PatientContext.Provider
      value={{
        loading,
        patients,
        selectedPatient,

        fetchPatients,
        getPatientById,

        createPatient,
        updatePatient,
        deletePatient,

        publicRegister,

        requestPasswordReset,
        resetPassword,
      }}
    >
      {children}
    </PatientContext.Provider>
  );
};
