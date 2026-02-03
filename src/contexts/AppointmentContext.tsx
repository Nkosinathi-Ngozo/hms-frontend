// contexts/AppointmentContext.tsx
import { createContext, useContext, useEffect, useState } from "react";
import API from "@/utils/api";
import { useAuth } from "./AuthContext";
import * as Models from "@/contexts/Entities";

interface AppointmentContextType {
  loading: boolean;
  appointments: Models.IAppointment[];
  selectedAppointment: Models.IAppointment | null;

  // Fetch
  fetchAppointments: (day?: string) => Promise<void>;
  getAppointmentById: (id: number) => Promise<Models.IAppointment | null>;

  // CRUD
  createAppointment: (data: Models.IAppointmentCreate) => Promise<Models.IAppointment>;
  updateAppointment: (id: number, data: Models.IAppointmentUpdate) => Promise<Models.IAppointment>;
  deleteAppointment: (id: number) => Promise<void>;
}

const AppointmentContext = createContext<AppointmentContextType | undefined>(undefined);

export const useAppointments = () => {
  const ctx = useContext(AppointmentContext);
  if (!ctx) throw new Error("useAppointments must be used within AppointmentProvider");
  return ctx;
};

export const AppointmentProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [appointments, setAppointments] = useState<Models.IAppointment[]>([]);
  const [selectedAppointment, setSelectedAppointment] = useState<Models.IAppointment | null>(null);
  const { user } = useAuth();

  // Optionally fetch appointments on user login
  useEffect(() => {
    if (user) fetchAppointments().catch(() => {});
  }, [user]);

  const fetchAppointments = async (day?: string) => {
    try {
      setLoading(true);
      const url = day ? `/appointments/on/${day}` : `/api/appointments`;
      const res = await API.get(url);
      setAppointments(res.data || []);
    } finally {
      setLoading(false);
    }
  };

  const getAppointmentById = async (id: number) => {
    try {
      setLoading(true);
      const res = await API.get(`/api/appointments/${id}`);
      setSelectedAppointment(res.data || null);
      return res.data || null;
    } finally {
      setLoading(false);
    }
  };

  const createAppointment = async (data: Models.IAppointmentCreate) => {
    const res = await API.post("/api/appointments", data);
    return res.data;
  };

  const updateAppointment = async (id: number, data: Models.IAppointmentUpdate) => {
    const res = await API.patch(`/api/appointments/${id}`, data);
    return res.data;
  };

  const deleteAppointment = async (id: number) => {
    const res = await API.delete(`/api/appointments/${id}`);
    return res.data;
  };

  return (
    <AppointmentContext.Provider
      value={{
        loading,
        appointments,
        selectedAppointment,
        fetchAppointments,
        getAppointmentById,
        createAppointment,
        updateAppointment,
        deleteAppointment,
      }}
    >
      {children}
    </AppointmentContext.Provider>
  );
};
