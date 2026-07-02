import { createContext, useContext, useState } from "react";

export const AuthContext = createContext();

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}

export function AuthProvider({ children }) {
  const [token,setToken]=useState(localStorage.getItem("token"));
  const [role,setRole]=useState(localStorage.getItem("role"));

  const login=(t,r)=>{
    localStorage.setItem("token",t);
    localStorage.setItem("role",r);
    setToken(t);
    setRole(r);
  };

  const logout=()=>{
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    window.location.replace("/");
  };

  return(
    <AuthContext.Provider value={{token,role,login,logout}}>
      {children}
    </AuthContext.Provider>
  )
}
