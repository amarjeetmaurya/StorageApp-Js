import { useState } from "react";
import { Outlet, useNavigate } from "react-router-dom";
import {
  Folder,
  Home,
  Users,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronDown,
} from "lucide-react";
import { useAuth } from "../contexts/AuthContent";
import { logout, logoutAll } from "../api/authApi";
import { useModal } from "../contexts/ModalContext";
import formatSize from "../utils/formatSize";

// const BASE_URL = import.meta.env.VITE_BASE_URL;

const DashboardLayout = () => {
  const { user, setIsAuth } = useAuth();
  console.log(user);
  const { showModal, showConfirmModal, closeConfirmModal } = useModal();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const navigate = useNavigate();

  const menuItems = [
    {
      id: "files",
      path: "/",
      icon: Home,
      label: "My Drive",
      roles: ["user", "admin", "owner"],
    },
    {
      id: "users",
      path: "/users",
      icon: Users,
      label: "Users",
      roles: ["admin", "owner"],
    },
    {
      id: "settings",
      path: "/settings",
      icon: Settings,
      label: "Settings",
      roles: ["user", "admin", "owner"],
    },
  ];

  const visibleMenuItems = menuItems.filter((item) =>
    item.roles.includes(user.role),
  );

  // Logout handler (current device only)
  const handleLogout = async () => {
    const res = await logout();
    console.log(res);
    if (res.success) {
      showModal("Success", "Logged out successfully!", "success");
      setTimeout(() => {
        setIsAuth(false);
        navigate("/login");
      }, 1500);
    } else {
      showModal("Error", "Logout failed", "error");
    }
  };

  // Logout from all devices
  const handleLogoutAll = () => {
    showConfirmModal(
      "Logout All Devices",
      "Are you sure you want to logout from all devices?",
      async () => {
        const res = await logoutAll();
        if (res.success) {
          showModal("Success", "Logged out from all devices!", "success");
          setTimeout(() => {
            setIsAuth(false);
            navigate("/login");
          }, 1500);
          closeConfirmModal();
        } else {
          showModal("Error", "Failed to logout all.", "error");
        }
      },
      "warning",
    );
  };

  return (
    <div className="h-screen flex flex-col bg-gray-50">
      {/* Top Navigation */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="lg:hidden p-2 hover:bg-gray-100 rounded-lg"
          >
            <Menu className="w-6 h-6" />
          </button>
          <div className="flex items-center gap-2">
            <div className="p-2 bg-indigo-600 rounded-lg">
              <Folder className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-gray-800 hidden sm:inline">
              CloudStore
            </span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="hidden md:flex items-center gap-2 px-3 py-1 bg-gray-100 rounded-full">
            <span className="text-sm font-medium capitalize">{user.role}</span>
          </div>

          {/* User Menu Dropdown */}
          <div className="relative">
            <button
              onClick={() => setShowUserMenu(!showUserMenu)}
              className="flex items-center gap-2 p-1 hover:bg-gray-100 rounded-lg transition"
            >
              <img
                src={user.picture}
                alt={user.name}
                className="w-8 h-8 rounded-full"
              />
              <div className="hidden sm:block text-left">
                <p className="text-sm font-medium">{user.name}</p>
                <p className="text-xs text-gray-500">{user.email}</p>
              </div>
              <ChevronDown className="w-4 h-4 text-gray-600 hidden sm:block" />
            </button>

            {/* Dropdown Menu */}
            {showUserMenu && (
              <>
                <div
                  className="fixed inset-0 z-30"
                  onClick={() => setShowUserMenu(false)}
                ></div>
                <div className="absolute right-0 mt-2 w-64 bg-white border border-gray-200 rounded-lg shadow-lg py-2 z-40">
                  {/* User Info (visible on mobile) */}
                  <div className="sm:hidden px-4 py-3 border-b border-gray-200">
                    <p className="text-sm font-medium">{user.name}</p>
                    <p className="text-xs text-gray-500">{user.email}</p>
                    <span className="inline-block mt-2 px-2 py-1 bg-gray-100 rounded-full text-xs font-medium capitalize">
                      {user.role}
                    </span>
                  </div>

                  {/* Profile */}
                  <button
                    onClick={() => {
                      navigate("/settings");
                      setShowUserMenu(false);
                    }}
                    className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center gap-3 text-sm text-gray-700"
                  >
                    <Settings className="w-4 h-4" />
                    Account Settings
                  </button>

                  <div className="border-t border-gray-200 my-2"></div>

                  {/* Logout */}
                  <button
                    onClick={handleLogout}
                    className="w-full px-4 py-2 text-left hover:bg-gray-100 flex items-center gap-3 text-sm text-gray-700"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout
                  </button>

                  {/* Logout All Devices */}
                  <button
                    onClick={handleLogoutAll}
                    className="w-full px-4 py-2 text-left hover:bg-red-50 flex items-center gap-3 text-sm text-red-600"
                  >
                    <LogOut className="w-4 h-4" />
                    Logout All Devices
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <div
          className={`${
            sidebarOpen ? "translate-x-0" : "-translate-x-full"
          } lg:translate-x-0 fixed lg:static inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200 transition-transform duration-300 ease-in-out flex flex-col mt-0`}
        >
          <div className="flex items-center justify-between p-4 lg:hidden border-b border-gray-200">
            <span className="font-bold text-lg">Menu</span>
            <button
              onClick={() => setSidebarOpen(false)}
              className="p-2 hover:bg-gray-100 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 p-4">
            <ul className="space-y-2">
              {visibleMenuItems.map((item) => (
                <li key={item.id}>
                  <button
                    onClick={() => {
                      navigate(item.path);
                      setSidebarOpen(false);
                    }}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition ${
                      window.location.pathname === item.path
                        ? "bg-indigo-50 text-indigo-600"
                        : "text-gray-700 hover:bg-gray-100"
                    }`}
                  >
                    <item.icon className="w-5 h-5" />
                    <span className="font-medium">{item.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="p-4 border-t border-gray-200">
            <div className="bg-gray-50 rounded-lg p-4">
              <p className="text-sm font-medium mb-2">Storage</p>
              <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                <div
                  className="bg-indigo-600 h-2 rounded-full"
                  style={{
                    width: `${(user.usedStorageInBytes / user.maxStorageInBytes) * 100}%`,
                  }}
                ></div>
              </div>
              <p className="text-xs text-gray-600">
                {formatSize(user.usedStorageInBytes)} of{" "}
                {formatSize(user.maxStorageInBytes)} used
              </p>
            </div>
          </div>
        </div>

        {/* Overlay for mobile */}
        {sidebarOpen && (
          <div
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 bg-gray-500/[.35] z-30 lg:hidden"
          ></div>
        )}

        {/* Main Content - This is where child routes render */}
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;
