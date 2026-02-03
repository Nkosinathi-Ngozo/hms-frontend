import React, { createContext, useContext, useState, useEffect } from "react";
import API from "@/utils/api";
import * as Models from "@/contexts/Entities";
import { useAuth } from "./AuthContext";

interface WorkspacesContextType {
  workspaces: Models.IWorkspace[];
  loading: boolean;
  fetchWorkspaces: () => Promise<void>;
  getWorkspace: (id: string) => Promise<Models.IWorkspace>;
  createWorkspace: (data: Models.IWorkspaceCreate) => Promise<Models.IWorkspace>;
  updateWorkspace: (id: string, data: Models.IWorkspaceUpdate) => Promise<Models.IWorkspace>;
  deleteWorkspace: (id: string) => Promise<void>;
}

const WorkspacesContext = createContext<WorkspacesContextType | null>(null);

export const useWorkspaces = () => {
  const ctx = useContext(WorkspacesContext);
  if (!ctx) throw new Error("useWorkspaces must be used inside WorkspacesProvider");
  return ctx;
};

export const WorkspacesProvider = ({ children }: { children: React.ReactNode }) => {
  const [workspaces, setWorkspaces] = useState<Models.IWorkspace[]>([]);
  const [loading, setLoading] = useState(false);

   const { user } = useAuth();
  
  useEffect(() => {
      if (user) {
          fetchWorkspaces()
      }
  }, [user]);

  // GET /api/workspaces
  const fetchWorkspaces = async () => {
    setLoading(true);
    try {
      const res = await API.get("/api/workspaces");
      setWorkspaces(res.data);
    } catch (err) {
      console.error("Failed to fetch workspaces", err);
    } finally {
      setLoading(false);
    }
  };

  // GET /api/workspaces/:id
  const getWorkspace = async (id: string) => {
    const res = await API.get(`/api/workspaces/${id}`);
    return res.data;
  };

  // POST /api/workspaces
  const createWorkspace = async (data: Models.IWorkspaceCreate) => {
    const res = await API.post("/api/workspaces", data);
    await fetchWorkspaces();
    return res.data;
  };

  // PUT /api/workspaces/:id
  const updateWorkspace = async (id: string, data: Models.IWorkspaceUpdate) => {
    const res = await API.put(`/api/workspaces/${id}`, data);
    await fetchWorkspaces();
    return res.data;
  };

  // DELETE /api/workspaces/:id
  const deleteWorkspace = async (id: string) => {
    await API.delete(`/api/workspaces/${id}`);
    setWorkspaces(prev => prev.filter(w => w.id !== id));
  };

  useEffect(() => {
    fetchWorkspaces();
  }, []);

  return (
    <WorkspacesContext.Provider
      value={{
        workspaces,
        loading,
        fetchWorkspaces,
        getWorkspace,
        createWorkspace,
        updateWorkspace,
        deleteWorkspace,
      }}
    >
      {children}
    </WorkspacesContext.Provider>
  );
};
