import {
  Bell,
  ChevronDown,
  Globe,
  Mail,
  Search,
  User,
  LogOut,
} from "lucide-react";

import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuthStore } from "@/store/authStore";
import Button from "@/components/common/Button";
import { ConfirmDialog } from "@/components/common";

function MainNavbar() {
  const navigate = useNavigate();

  const [openConfirmDialog , setOpenConfirmDialog] = useState(false);

  const logout = useAuthStore(
    (state) => state.logout
  );

  const user = useAuthStore(
    (state) => state.user
  );

  const [openDropdown, setOpenDropdown] =
    useState(false);

  const dropdownRef = useRef(null);

  const handleLogout = () => {
    logout();

    navigate("/login");
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(
          e.target
        )
      ) {
        setOpenDropdown(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleClickOutside
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleClickOutside
      );
    };
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-[#F5F5F5] px-4 py-2 shadow-sm lg:px-10">
      <div className="flex items-center justify-between gap-5">
        {/* LEFT */}
        <div className="flex items-center gap-5">
          {/* LOGO */}
          <h1 className="text-4xl font-black tracking-wide">
            LOGO
          </h1>

          
        </div>

        {/* CENTER */}
        <div className="flex items-center gap-5">
          {/* SEARCH */}
          <div className="hidden h-[40px] items-center overflow-hidden rounded-xl bg-[#ECECEC] lg:flex">
            {/* MENU */}
            <div className="flex items-center gap-8 px-6 cursor-pointer">
              <Globe size={22} />

              <span className="text-lg">
                Menu
              </span>

              <ChevronDown
                size={18}
              />
            </div>

            {/* DIVIDER */}
            <div className="h-7 w-[1px] bg-gray-300" />

            {/* INPUT */}
            <div className="flex items-center">
              <input
                type="text"
                placeholder="Search..."
                className="w-[520px] bg-transparent px-5 text-lg outline-none"
              />
              <Button variant="primary" className="mr-2 flex h-[30px] w-[70px] items-center justify-center">
                <Search size={24} />
              </Button>
            </div>
          </div>
        </div>

        {/* RIGHT */}
        <div className="flex items-center gap-5">
          {/* MAIL */}
          <button className="flex h-[40px] w-[40px] items-center justify-center rounded-xl bg-[#1F1B1B] text-white cursor-pointer">
            <Mail size={22} />
          </button>

          {/* NOTIFICATION */}
          <button className="relative cursor-pointer">
            <Bell size={30} />

            <span className="absolute -right-1 -top-1 h-3 w-3 rounded-full bg-red-600" />
          </button>

          {/* PROFILE */}
          <div
            className="relative"
            ref={dropdownRef}
          >
            <button
              onClick={() =>
                setOpenDropdown(
                  !openDropdown
                )
              }
              className="flex items-center rounded-xl border bg-white hover:bg-gray-200 px-1 py-1 cursor-pointer"
            >
              <img
                src={
                  user?.avatar ||
                  "https://i.pravatar.cc/100"
                }
                alt="profile"
                className="h-10 w-10 rounded-lg object-cover"
              />

              <ChevronDown
                size={18}
              />
            </button>

            {/* DROPDOWN */}
            {openDropdown && (
              <div className="absolute right-0 top-[70px] w-[220px] overflow-hidden rounded-2xl border bg-white shadow-xl">
                {/* USER */}
                <div className="border-b p-4">
                  <p className="font-semibold">
                    {user?.firstName}{" "}
                    {user?.lastName}
                  </p>

                  <p className="mt-1 text-sm text-gray-500">
                    {user?.email}
                  </p>
                </div>

                {/* MENU */}
                <div className="p-2">
                  {/* Properties */}
                  <button
                    onClick={() =>
                      navigate(
                        "/properties"
                      )
                    }
                    className="flex w-full items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-gray-100 cursor-pointer"
                  >
                    <User size={18} />

                    <span>
                      Properties
                    </span>
                  </button>

                  {/* LOGOUT */}
                  <button
                    onClick={() =>
                      setOpenConfirmDialog(true)
                    }
                    className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-red-600 transition hover:bg-red-50 cursor-pointer"
                  >
                    <LogOut
                      size={18}
                    />

                    <span>
                      Logout
                    </span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* MOBILE SEARCH */}
      <div className="mt-4 flex h-[55px] items-center overflow-hidden rounded-xl bg-[#ECECEC] lg:hidden">
        <input
          type="text"
          placeholder="Search..."
          className="flex-1 bg-transparent px-5 outline-none"
        />

        <button className="mr-2 flex h-[42px] w-[60px] items-center justify-center rounded-lg bg-red-600 text-white">
          <Search size={20} />
        </button>
      </div>

      <ConfirmDialog
        open={openConfirmDialog}
        title="Logout"
        description="Are you sure want to logout?"
        confirmText="Yes"
        cancelText="No"
        onCancel={() =>
          setOpenConfirmDialog(false)
        }
        onConfirm={
          handleLogout
        }
      />
    </header>
  );
}

export default MainNavbar;