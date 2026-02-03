import React, { createContext, useContext } from "react";
import API from "@/utils/api";
const BASE_URL = import.meta.env.VITE_API_URL;

interface UploadResult {
  videoId?: string;
  url: string;
  success?: boolean;
}



interface UploadContextType {
  uploadImage: (file: File) => Promise<UploadResult | null>;
}

const UploadContext = createContext<UploadContextType | undefined>(undefined);

export const UploadProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
      
  

  const uploadImage = async (file: File): Promise<UploadResult | null> => {
    try {
      const formData = new FormData();
      formData.append('file', file);

      const res = await API.post('/upload/images', formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      // Return the public URL instead of server path
      return { url: `${BASE_URL}/${res.data.file_path}`, success: res.data.success };
    } catch (error) {
      console.error('Failed to upload image:', error);
      return null;
    }
  };

  

  return (
    <UploadContext.Provider value={{ uploadImage }}>
      {children}
    </UploadContext.Provider>
  );
};

export const useUpload = (): UploadContextType => {
  const context = useContext(UploadContext);
  if (!context) {
    throw new Error("useUpload must be used within an UploadProvider");
  }
  return context;
};
