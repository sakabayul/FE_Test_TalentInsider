import {
  Search,
  Bell,
  ChevronDown,
  User,
  LogOut,
} from "lucide-react";
import { useState, useRef } from "react";
import { useNavigate, NavLink } from "react-router-dom";
import {
  useAuthStore,
} from "@/store/authStore";
import { ConfirmDialog } from "@/components/common";

function PropertyNavbar({
  search,
  onSearchChange,
}) {
  const [openConfirmDialog , setOpenConfirmDialog] = useState(false);

  const navLinks = [
    {
      label: "Property",
      path: "/properties",
    },
    {
      label: "Profile",
      path: "/profile",
    },
  ];

  const navigate = useNavigate();
  
  const logout = useAuthStore(
    (state) => state.logout
  );
  
  const user = useAuthStore(
    (state) => state.user
  );
  
  const [openDropdown, setOpenDropdown] = useState(false);
  
  const dropdownRef = useRef(null);
  
  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <header className="bg-transparant px-8 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-10 z-0">
          <h1 className="text-3xl font-bold text-white">
            LOGO
          </h1>

          <div className="flex gap-3">
            <input
              type="text"
              value={search}
              onChange={(e) =>
                onSearchChange(
                  e.target.value
                )
              }
              placeholder="Search"
              className="w-[350px] rounded-md px-4 py-2 outline-none bg-white"
            />

            <button className="rounded-md bg-blue-900 px-5 text-white cursor-pointer">
              <Search />
            </button>
          </div>
        </div>

        <div className="flex items-center gap-8 z-10">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              className={({ isActive }) =>
                `transition hover:text-gray-200 ${
                  isActive
                    ? "font-semibold text-white"
                    : "text-gray-200"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          {/* NOTIFICATION */}
          <button className="relative cursor-pointer text-white">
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
              className="flex items-center rounded-xl border hover:bg-gray-100 px-1 py-1 cursor-pointer text-white hover:text-black"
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
                  {/* Profile */}
                  <button
                    onClick={() =>
                      navigate(
                        "/profile"
                      )
                    }
                    className="flex w-full items-center gap-3 rounded-xl px-4 py-3 transition hover:bg-gray-100 cursor-pointer"
                  >
                    <User size={18} />

                    <span>
                      Profile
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
      
      {/* DIALOG */}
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

export default PropertyNavbar;