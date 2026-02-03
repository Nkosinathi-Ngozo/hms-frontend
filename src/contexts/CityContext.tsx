import React, { createContext, useContext, useState, useEffect } from "react";
import API from "@/utils/api";
import * as Models from "@/contexts/Entities";


interface CityContextType {
  loading: boolean;
  cities: Models.ICity[];
  fetchCities: () => Promise<void>;
  createCity: (data: { name: string }) => Promise<Models.ICity>;
  updateCity: (id: number, data: { name: string }) => Promise<Models.ICity>;
  deleteCity: (id: number) => Promise<void>;
}

// -----------------------------
// Context
// -----------------------------
const CityContext = createContext<CityContextType | undefined>(undefined);

export const useCities = () => {
  const ctx = useContext(CityContext);
  if (!ctx) throw new Error("useCities must be used within CityProvider");
  return ctx;
};

// -----------------------------
// Provider
// -----------------------------
export const CityProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [cities, setCities] = useState<Models.ICity[]>([]);

  // Fetch all cities
  const fetchCities = async () => {
    try {
      setLoading(true);
      const res = await API.get("/cities");
      setCities(res.data || []);
    } finally {
      setLoading(false);
    }
  };

  // Create a city
  const createCity = async (data: { name: string }) => {
    const res = await API.post("/cities", data);
    setCities(prev => [...prev, res.data]);
    return res.data;
  };

  // Update a city
  const updateCity = async (id: number, data: { name: string }) => {
    const res = await API.patch(`/cities/${id}`, data);
    setCities(prev => prev.map(c => (c.id === id ? res.data : c)));
    return res.data;
  };

  // Delete a city
  const deleteCity = async (id: number) => {
    await API.delete(`/cities/${id}`);
    setCities(prev => prev.filter(c => c.id !== id));
  };

  // Auto-fetch on mount
  useEffect(() => {
    fetchCities();
  }, []);

  return (
    <CityContext.Provider value={{ loading, cities, fetchCities, createCity, updateCity, deleteCity }}>
      {children}
    </CityContext.Provider>
  );
};
