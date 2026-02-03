import React, { createContext, useContext, useState, useEffect } from "react";
import API from "@/utils/api"; // <-- your API wrapper
import * as Models from "@/contexts/Entities";
import { useAuth } from "./AuthContext";


interface SpecialtiesContextType {
  specialties: Models.ISpecialty[];
  loading: boolean;
  fetchSpecialties: () => Promise<void>;
}

const SpecialtiesContext = createContext<SpecialtiesContextType | null>(null);

export const useSpecialties = () => {
  const ctx = useContext(SpecialtiesContext);
  if (!ctx) throw new Error("useSpecialties must be used inside SpecialtiesProvider");
  return ctx;
};

export const SpecialtiesProvider = ({ children }: { children: React.ReactNode }) => {
  const [specialties, setSpecialties] = useState<Models.ISpecialty[]>([]);
  const [loading, setLoading] = useState(false);
 const { user } = useAuth();

useEffect(() => {
    if (user) {
        fetchSpecialties()
    }
}, [user]);
  const fetchSpecialties = async () => {
    setLoading(true);
    try {
      const res = await API.get("/specialties");
      setSpecialties(res.data.specialties);
    } catch (err) {
      console.error("Failed to fetch specialties", err);
    } finally {
      setLoading(false);
    }
  };

  

  

  useEffect(() => {
    fetchSpecialties();
  }, []);

  return (
    <SpecialtiesContext.Provider
      value={{
        specialties,
        loading,
        fetchSpecialties,
      }}
    >
      {children}
    </SpecialtiesContext.Provider>
  );
};
