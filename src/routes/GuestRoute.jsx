import { Navigate } from "react-router-dom";

import { useAuthStore } from "@/store/authStore";

function GuestRoute({
  children,
}) {
  const token =
    useAuthStore(
      (state) => state.token
    );

  if (token) {
    return (
      <Navigate
        to="/properties"
        replace
      />
    );
  }

  return children;
}

export default GuestRoute;