import { createContext, useContext, useState } from "react";
import type { Product } from "../types";

type AppContextProps = {
  allProducts: Product[];
  setAllProducts: React.Dispatch<React.SetStateAction<Product[]>>;
};

export const AppContext = createContext<AppContextProps | null>(null);

export const AppProvider = ({ children }: { children: React.ReactNode }) => {
  const [allProducts, setAllProducts] = useState<Product[]>([]);

  return (
    <AppContext.Provider value={{ allProducts, setAllProducts }}>
      {children}
    </AppContext.Provider>
  );
};

const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error("useAppContext must be used within AppProvider");
  }
  return context;
};

export default useAppContext;
