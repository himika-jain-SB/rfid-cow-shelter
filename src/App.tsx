import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import React from "react";

import AdminLayout from "./pages/AdminLayout";
import DonorLayout from "./pages/DonorLayout";

import Dashboard from "./pages/Dashboard";
import Animals from "./pages/Animals";
import AnimalDetail from "./pages/AnimalDetail";
import Health from "./pages/Health";
import Feeding from "./pages/Feeding";
import Donors from "./pages/Donors";
import Reports from "./pages/Reports";
import Alerts from "./pages/Alerts";
import Scans from "./pages/Scans";
import Movement from "./pages/Movement";

import Security from "./pages/Security";
import Login from "./pages/Login";
import DonorDashboard from "./pages/DonorDashboard";
import DonorDonations from "./pages/DonorDonations";
import DonorProfile from "./pages/DonorProfile";
import Donations from "./pages/Donations";

import ProtectedRoute from "@/components/ProtectedRoute";

export default function App() {
  const location = useLocation();

  const RedirectByRole = () => {
    const role = localStorage.getItem("userRole");
    if (role === "Donor") return <Navigate to="/donor-dashboard" replace />;
    if (["Admin", "Vet", "Caretaker", "DonorManager", "Auditor"].includes(role || "")) {
      return <Navigate to="/dashboard" replace />;
    }
    return <Navigate to="/login" replace />;
  };

  return (
    <div className="relative min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Watermark */}
      <div
        className="pointer-events-none absolute top-1/2 left-1/2 
                    -translate-x-1/2 -translate-y-1/2 
                    text-9xl font-bold text-gray-300 dark:text-gray-700 
                    opacity-10 select-none whitespace-nowrap rotate-[-30deg]"
      >
        SOOCHAK BHARAT
      </div>

      <Routes>
        {/* Public */}
        <Route path="/login" element={<Login />} />

        {/* Admin/Vet/Caretaker layout */}
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute allowedRoles={["Admin", "Vet", "Caretaker"]}>
              <AdminLayout>
                <Dashboard />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        {/* Other Admin Pages */}
        <Route
          path="/animals"
          element={
            <ProtectedRoute allowedRoles={["Admin", "Vet", "Caretaker"]}>
              <AdminLayout>
                <Animals />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/animals/:id"
          element={
            <ProtectedRoute allowedRoles={["Admin", "Vet", "Caretaker"]}>
              <AdminLayout>
                <AnimalDetail />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/health"
          element={
            <ProtectedRoute allowedRoles={["Admin", "Vet", "Caretaker"]}>
              <AdminLayout>
                <Health />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/feeding"
          element={
            <ProtectedRoute allowedRoles={["Admin", "Vet", "Caretaker"]}>
              <AdminLayout>
                <Feeding />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/donors"
          element={
            <ProtectedRoute allowedRoles={["Admin", "DonorManager"]}>
              <AdminLayout>
                <Donors />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/movement"
          element={
            <ProtectedRoute allowedRoles={["Admin", "Caretaker"]}>
              <AdminLayout>
                <Movement />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/reports"
          element={
            <ProtectedRoute allowedRoles={["Admin", "DonorManager"]}>
              <AdminLayout>
                <Reports />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/alerts"
          element={
            <ProtectedRoute allowedRoles={["Admin", "Vet", "Caretaker"]}>
              <AdminLayout>
                <Alerts />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/scans"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <AdminLayout>
                <Scans />
              </AdminLayout>
            </ProtectedRoute>
          }
        />
        <Route
          path="/security"
          element={
            <ProtectedRoute allowedRoles={["Admin", "Auditor"]}>
              <AdminLayout>
                <Security />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        {/* Admin Donations Page */}
        <Route
          path="/donations"
          element={
            <ProtectedRoute allowedRoles={["Admin"]}>
              <AdminLayout>
                <Donations />
              </AdminLayout>
            </ProtectedRoute>
          }
        />

        {/* Donor-only layout with nested routes */}
        <Route
          path="/donor-dashboard"
          element={
            <ProtectedRoute allowedRoles={["Donor"]}>
              <DonorLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<DonorDashboard />} />
          <Route path="donations" element={<DonorDonations />} />
          <Route path="profile" element={<DonorProfile />} />
        </Route>

        {/* Default redirect */}
        <Route path="*" element={<RedirectByRole />} />
      </Routes>
    </div>
  );
}
