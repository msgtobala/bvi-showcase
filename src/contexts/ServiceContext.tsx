import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";
import { DEFAULT_SERVICE_ID } from "@/config/services";

interface ServiceContextValue {
  currentService: string;
  setCurrentService: (id: string) => void;
}

const ServiceContext = createContext<ServiceContextValue | null>(null);

export function ServiceProvider({ children }: { children: ReactNode }) {
  const [currentService, setCurrentService] = useState(DEFAULT_SERVICE_ID);

  return (
    <ServiceContext.Provider value={{ currentService, setCurrentService }}>
      {children}
    </ServiceContext.Provider>
  );
}

export function useService() {
  const ctx = useContext(ServiceContext);
  if (!ctx) {
    throw new Error("useService must be used within ServiceProvider");
  }
  return ctx;
}
