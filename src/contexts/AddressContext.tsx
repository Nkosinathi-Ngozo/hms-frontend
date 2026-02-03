import React, { createContext, useContext, useState, useEffect } from "react";
import API from "../utils/api";
import { useAuth } from "./AuthContext";
import type { IAddress } from "@/contexts/Entities";

interface AddressContextType {
  address: IAddress[];
  createAddress: (address: Omit<IAddress, "id">) => Promise<{ api_key: string } | null>;
  updateAddress: (id: string, address: Partial<IAddress>) => Promise<void>;
}

const AddressContext = createContext<AddressContextType | undefined>(undefined);

export const useAddress = (): AddressContextType => {
  const context = useContext(AddressContext);
  if (!context) throw new Error("useAddress must be used within an AddressProvider");
  return context;
};

export const AddressProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [address, setAddress] = useState<IAddress[]>([]);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
    }
  }, [user]);

  const createAddress = async (address: Omit<IAddress, "id">): Promise<{ api_key: string } | null> => {
    try {
      const response = await API.post("/address", address);
      const apiKey = response.data?.api_key;
      return { api_key: apiKey };
    } catch (error) {
      console.error("Failed to create address:", error);
      return null;
    }
  };

  const updateAddress = async (id: string, address: Partial<IAddress>) => {
    try {
      await API.put(`/address/${id}`, address);
    } catch (error) {
      console.error("Failed to update address:", error);
    }
  };

  return (
    <AddressContext.Provider
      value={{
        address,
        createAddress,
        updateAddress,
      }}
    >
      {children}
    </AddressContext.Provider>
  );
};
