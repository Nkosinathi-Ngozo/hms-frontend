import API from "@/utils/api";
import { createContext, useContext, useEffect, useState } from "react";
import { useAuth } from "./AuthContext";

interface UserContextType {
  loading: boolean;

  // Data
  users: any[];
  doctors: any[];
  receptionists: any[];
  profile: any | null;

  // Actions
  fetchUsers: () => Promise<void>;
  fetchMyProfile: () => Promise<void>;

  createReceptionist: (data: any) => Promise<any>;
  createDoctor: (data: any) => Promise<{success?: boolean, fullData: any}>;

  updateReceptionist: (id: number, data: any) => Promise<any>;
  updateDoctor: (id: number, data: any) => Promise<any>;

  changePassword: (data: any) => Promise<any>;
  deleteUser: (id: number) => Promise<any>;

  requestPasswordReset: (data: any) => Promise<any>;
  resetPassword: (data: any) => Promise<any>;
}

const UsersContext = createContext<UserContextType | undefined>(undefined);

export const useUser = () => {
  const ctx = useContext(UsersContext);
  if (!ctx) throw new Error("useUser must be used within UserProvider");
  return ctx;
};

export const UserProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState<any[]>([]);
  const [doctors, setDoctors] = useState<any[]>([]);
  const [receptionists, setReceptionists] = useState<any[]>([]);
  const [profile, setProfile] = useState<any | null>(null);
  const { user } = useAuth();

useEffect(() => {
    if (user) {
        fetchUsers()
    }
}, [user]);
  // ---------------------------
  // API CALLS
  // ---------------------------

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await API.get("/users");
      if (res.data.success) {
        setDoctors(res.data.doctors);
        //setReceptionists(res.data?.receptionists);
        //setUsers([...res.data.doctors, ...res.data?.receptionists]);
      }
    } finally {
      setLoading(false);
    }
  };

  const fetchMyProfile = async () => {
    try {
      setLoading(true);
      const res = await API.get("/users/profile");
      console.log(JSON.stringify(res.data.user))
      if (res.data.success) setProfile(res.data.user);
    } finally {
      setLoading(false);
    }
  };

  const createReceptionist = async (payload: any) => {
    const res = await API.post("/api/auth/signup/receptionist", payload);
    return res.data;
  };

  const createDoctor = async (payload: any) => {
    const res = await API.post("/auth/signup/doctor", payload);
    await fetchUsers()
    return res.data;
  };

  const updateReceptionist = async (id: number, payload: any) => {
    const res = await API.patch(`/users/receptionists/${id}`, payload);
    return res.data;
  };

  const updateDoctor = async (id: number, payload: any) => {
    const res = await API.patch(`/users/doctors/${id}`, payload);
    return res.data;
  };

  const changePassword = async (payload: any) => {
    const res = await API.patch("/auth/changepassword", payload);
    return res.data;
  };

  const deleteUser = async (id: number) => {
    const res = await API.delete(`/api/users/${id}`);
    return res.data;
  };

  const requestPasswordReset = async (payload: any) => {
    const res = await API.post("/request-password-reset", payload);
    return res.data;
  };

  const resetPassword = async (payload: any) => {
    const res = await API.post("/reset-password", payload);
    return res.data;
  };

  return (
    <UsersContext.Provider
      value={{
        loading,
        users,
        doctors,
        receptionists,
        profile,

        fetchUsers,
        fetchMyProfile,

        createReceptionist,
        createDoctor,

        updateReceptionist,
        updateDoctor,

        changePassword,
        deleteUser,

        requestPasswordReset,
        resetPassword,
      }}
    >
      {children}
    </UsersContext.Provider>
  );
};
