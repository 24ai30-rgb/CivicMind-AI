import { createContext, useContext, useState } from "react";

const AIContext = createContext();

export const AIProvider = ({ children }) => {
  const [aiData, setAIData] = useState(null);

  return (
    <AIContext.Provider value={{ aiData, setAIData }}>
      {children}
    </AIContext.Provider>
  );
};

export const useAI = () => useContext(AIContext);