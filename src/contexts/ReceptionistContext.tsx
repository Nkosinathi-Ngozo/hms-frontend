import { createContext, useContext, useState } from "react";
import API from "@/utils/api";

interface ReceptionistContextType {
  loading: boolean;
  profile: any | null;

  updateReceptionistProfile: (data: any) => Promise<any>;
}

const ReceptionistContext = createContext<ReceptionistContextType | undefined>(undefined);

export const useReceptionist = () => {
  const ctx = useContext(ReceptionistContext);
  if (!ctx) throw new Error("useReceptionist must be used inside ReceptionistProvider");
  return ctx;
};

export const ReceptionistProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [profile, setProfile] = useState<any | null>(null);

  // ------------------------------------------------------------
  // API CALL
  // ------------------------------------------------------------
  const updateReceptionistProfile = async (data: any) => {
    try {
      setLoading(true);

      const res = await API.patch("/api/users/receptionists/", data);

      // Save updated profile
      setProfile(res.data);

      return res.data;
    } finally {
      setLoading(false);
    }
  };

  return (
    <ReceptionistContext.Provider
      value={{
        loading,
        profile,

        updateReceptionistProfile,
      }}
    >
      {children}
    </ReceptionistContext.Provider>
  );
};
