import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./auth/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import GuardianDashboard from "./pages/GuardianDashboard";
import "./cartoon-backgrounds.css";


import Home from "./pages/Home";
import LoginChild from "./pages/LoginChild";
import LoginParent from "./pages/LoginParent";
import LoginAdmin from "./pages/LoginAdmin";

import RegisterChild from "./pages/RegisterChild";
import RegisterParent from "./pages/RegisterParent";

import Chat from "./pages/Chat";
import AdminDashboard from "./pages/AdminDashboard";

export default function App(){
  return(
    <AuthProvider>
      <BrowserRouter>
        <Routes>

          <Route path="/" element={<Home/>} />

          <Route path="/login/child" element={<LoginChild/>} />
          <Route path="/register/child" element={<RegisterChild/>} />

          <Route path="/login/parent" element={<LoginParent/>} />
          <Route path="/register/parent" element={<RegisterParent/>} />

          <Route path="/login/admin" element={<LoginAdmin/>} />

          <Route path="/chat"
            element={
              <ProtectedRoute role={["child","parent"]}>
                <Chat/>
              </ProtectedRoute>
            }
          />

          <Route path="/admin/dashboard"
            element={
              <ProtectedRoute role={["admin"]}>
                <AdminDashboard/>
              </ProtectedRoute>
            }
          />
          <Route
  path="/guardian/dashboard"
  element={
    <ProtectedRoute role={["parent"]}>
      <GuardianDashboard/>
    </ProtectedRoute>
  }
/>

          
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
