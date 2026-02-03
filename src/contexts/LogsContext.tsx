import API from "@/utils/api";
import { createContext, useContext, useEffect, useState } from "react";

interface LogsContextType {
  logs: string[];
  currentLogFile: string;
  setLogFile: (file: string) => void;
  fetchLogs: (file?: string) => Promise<void>;
  clearLogs: () => void;
}


const LogsContext = createContext<LogsContextType | undefined>(undefined);


export const useLogs = () => {
  const ctx = useContext(LogsContext);
  if (!ctx) throw new Error("useLogs must be used within logsProvider");
  return ctx;
};


export const LogsProvider : React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [logs, setLogs] = useState<string[]>([]);
  const [currentLogFile, setCurrentLogFile] = useState<string>("app");

  useEffect(() => {
    fetchLogs(currentLogFile);
  }, [currentLogFile]);

  const setLogFile = (file: string) => {+
    console.log(`currentLogFile ${file}`)
    setCurrentLogFile(file);
  };

  const fetchLogs = async (file?: string) => {
    const logFile = file || currentLogFile;
    console.log(logFile)
    try {
      console.log(`fetching ${logFile} logs...`)
      await API.get(`/logs/${logFile}`)
      .then(res => setLogs(res.data || []))
      .catch(err => console.error(`Failed to fetch ${logFile}.log:`, err));;

    } catch (err) {
      console.error(`Failed to fetch ${logFile}.log:`, err);
      setLogs([]);
    }
  };

  const clearLogs = () => setLogs([]);

  return (
    <LogsContext.Provider
      value={{ logs, currentLogFile, setLogFile, fetchLogs, clearLogs }}
    >
      {children}
    </LogsContext.Provider>
  );
};
