import { createContext, useContext, useEffect, useState } from "react";
import API from "@/utils/api";
import { useAuth } from "./AuthContext";

interface ProfileStatusContextType {
  loading: boolean;
  statuses: any[];

  fetchStatuses: () => Promise<void>;
  createStatus: (data: any) => Promise<any>;
  updateStatus: (id: number, data: any) => Promise<any>;
  deleteStatus: (id: number) => Promise<any>;
}

const ProfileStatusContext = createContext<ProfileStatusContextType | undefined>(undefined);

export const useProfileStatus = () => {
  const ctx = useContext(ProfileStatusContext);
  if (!ctx) throw new Error("useProfileStatus must be used inside ProfileStatusProvider");
  return ctx;
};

export const ProfileStatusProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [statuses, setStatuses] = useState<any[]>([]);
  const { user } = useAuth();

    useEffect(() => {
        if (user) {
            fetchStatuses()
        }
    }, [user]);
  // ------------------------------------------------------------
  // API CALLS
  // ------------------------------------------------------------

  const fetchStatuses = async () => {
    try {
      setLoading(true);
      const res = await API.get("/api/profile-status/");
      setStatuses(res.data);
    } finally {
      setLoading(false);
    }
  };

  const createStatus = async (data: any) => {
    const res = await API.post("/api/profile-status/", data);
    return res.data;
  };

  const updateStatus = async (id: number, data: any) => {
    const res = await API.put(`/api/profile-status/${id}`, data);
    return res.data;
  };

  const deleteStatus = async (id: number) => {
    const res = await API.delete(`/api/profile-status/${id}`);
    return res.data;
  };

  return (
    <ProfileStatusContext.Provider
      value={{
        loading,
        statuses,

        fetchStatuses,
        createStatus,
        updateStatus,
        deleteStatus,
      }}
    >
      {children}
    </ProfileStatusContext.Provider>
  );
};
