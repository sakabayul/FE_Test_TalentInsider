import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import LoginPage from "@/pages/auth/LoginPage";
import PropertyListPage from "@/pages/property/PropertyListPage";
import ProfilePage from "@/pages/profile/ProfilePage";

import ProtectedRoute from "@/routes/ProtectedRoute";
import GuestRoute from "@/routes/GuestRoute";

function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        {/* REDIRECT */}
        <Route
          path="/"
          element={
            <Navigate
              to="/properties"
            />
          }
        />

        {/* LOGIN */}
        <Route
          path="/login"
          element={
            <GuestRoute>
              <LoginPage />
            </GuestRoute>
          }
        />

        {/* PROTECTED */}
        <Route
          path="/properties"
          element={
            <ProtectedRoute>
              <PropertyListPage />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <ProfilePage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;