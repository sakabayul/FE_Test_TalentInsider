import { useState } from 'react'
import toast from "react-hot-toast";

import ComponentLogin from '@/components/login/ComponentLogin'
import ComponentRegister from '@/components/login/ComponentRegister'
import { useAuthStore } from "@/store/authStore";

export default function LoginPage() {
  const [authMode, setAuthMode] = useState('login')

  const setAuth = useAuthStore(
    (state) => state.setAuth
  );

  return (
    <div className="min-h-screen bg-[#d9d9d9] flex flex-col">
      {/* HEADER */}
      <header className="w-full flex items-center justify-between px-14 py-8">
        <h1 className="text-4xl font-bold tracking-wide">
          LOGO
        </h1>

        <p className="text-gray-700 text-md">
          Lorem ipsum dolor sit amet,
          consectetur adipiscing elit
        </p>
      </header>

      {/* CONTENT */}
      {authMode === 'login' ? (
        <ComponentLogin
          onSwitchToRegister={() =>
            setAuthMode('register')
          }
          onLoginSuccess={(user) => {
            setAuth({
              user: user.user,
              token: user.access_token,
            });

            toast.success(
              "Login Success!"
            );
          }}
        />
      ) : (
        <ComponentRegister
          onSwitchToLogin={() =>
            setAuthMode('login')
          }
          onRegisterSuccess={(user) => {
            toast.success(
              "Register berhasil!"
            );
          }}
        />
      )}
    </div>
  )
}