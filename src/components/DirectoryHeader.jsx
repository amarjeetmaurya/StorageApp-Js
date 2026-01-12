import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { User, LogOut, LogIn, Moon, Sun } from "lucide-react";

export const BASE_URL = import.meta.env.VITE_BASE_URL;

function DirectoryHeader() {
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [loggedIn, setLoggedIn] = useState(false);
  const [userName, setUserName] = useState("Guest User");
  const [userEmail, setUserEmail] = useState("guest@example.com");
  const [userPicture, setUserPicture] = useState("");
  const [isDarkMode, setIsDarkMode] = useState(false);

  const userMenuRef = useRef(null);
  const navigate = useNavigate();

  // Fetch user info from /user on mount
  useEffect(() => {
    async function fetchUser() {
      try {
        const response = await fetch(`${BASE_URL}/auth/user`, {
          credentials: "include",
        });
        if (response.ok) {
          const data = await response.json();
          setUserName(data.name);
          setUserEmail(data.email);
          setLoggedIn(true);
        } else if (response.status === 401) {
          setUserName("Guest User");
          setUserEmail("guest@example.com");
          setLoggedIn(false);
        } else {
          console.error("Error fetching user info:", response.status);
        }
      } catch (err) {
        console.error("Error fetching user info:", err);
      }
    }
    fetchUser();
  }, []);

  // Toggle user menu
  const handleUserIconClick = () => {
    setShowUserMenu((prev) => !prev);
  };

  // Logout handler
  const handleLogout = async () => {
    try {
      const response = await fetch(`${BASE_URL}/auth/user/logout`, {
        method: "POST",
        credentials: "include",
      });
      if (response.ok) {
        console.log("Logged out successfully");
        setLoggedIn(false);
        setUserName("Guest User");
        setUserEmail("guest@example.com");
        navigate("/login");
      } else {
        console.error("Logout failed");
      }
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      setShowUserMenu(false);
    }
  };

  const handleLogoutAll = async () => {
    try {
      const response = await fetch(`${BASE_URL}/auth/user/logout-all`, {
        method: "POST",
        credentials: "include",
      });
      if (response.ok) {
        console.log("Logged out successfully");
        setLoggedIn(false);
        setUserName("Guest User");
        setUserEmail("guest@example.com");
        navigate("/login");
      } else {
        console.error("Logout failed");
      }
    } catch (err) {
      console.error("Logout error:", err);
    } finally {
      setShowUserMenu(false);
    }
  };

  // Close menu on outside click
  useEffect(() => {
    function handleDocumentClick(e) {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target)) {
        setShowUserMenu(false);
      }
    }
    document.addEventListener("mousedown", handleDocumentClick);
    return () => {
      document.removeEventListener("mousedown", handleDocumentClick);
    };
  }, []);

  // Placeholder dark mode toggle
  const toggleDarkMode = () => {
    setIsDarkMode((prev) => !prev);
    console.log("Dark mode toggled:", !isDarkMode);
  };

  return (
    <header className="fixed top-0 w-full flex items-center justify-end px-8 py-4 bg-white border-b border-gray-200 shadow-sm">
      <div className="flex items-center gap-3">
        {/* Dark/Light Mode Toggle */}
        <button
          className="p-2.5 rounded-full hover:bg-gray-100 transition-all duration-200 text-gray-600 hover:text-blue-600 hover:shadow-md"
          title={isDarkMode ? "Light Mode" : "Dark Mode"}
          onClick={toggleDarkMode}
        >
          {isDarkMode ? (
            <Sun className="w-5 h-5" />
          ) : (
            <Moon className="w-5 h-5" />
          )}
        </button>

        {/* User Icon & Dropdown Menu */}
        <div className="relative" ref={userMenuRef}>
          <button
            className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-200 hover:scale-105"
            title="User Menu"
            onClick={handleUserIconClick}
          >
            {userPicture ? (
              <img 
                className="w-full h-full rounded-full object-cover" 
                src={userPicture} 
                alt={userName} 
              />
            ) : (
              <User className="w-5 h-5 text-white" />
            )}
          </button>

          {showUserMenu && (
            <div className="absolute right-0 mt-2 w-64 bg-white rounded-xl shadow-2xl border border-gray-200 py-2 z-50 animate-in fade-in slide-in-from-top-2 duration-200">
              {loggedIn ? (
                <>
                  {/* Display name & email if logged in */}
                  <div className="px-4 py-3 border-b border-gray-100">
                    <p className="font-semibold text-gray-900 text-sm truncate">
                      {userName}
                    </p>
                    <p className="text-xs text-gray-500 truncate mt-0.5">
                      {userEmail}
                    </p>
                  </div>
                  
                  <div
                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 cursor-pointer transition-colors text-gray-700 hover:text-gray-900"
                    onClick={handleLogout}
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="text-sm font-medium">Logout</span>
                  </div>
                  
                  <div
                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50 cursor-pointer transition-colors text-gray-700 hover:text-gray-900"
                    onClick={handleLogoutAll}
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="text-sm font-medium">Logout All Devices</span>
                  </div>
                </>
              ) : (
                <>
                  {/* Show Login if not logged in */}
                  <div
                    className="flex items-center gap-3 px-4 py-2.5 hover:bg-blue-50 cursor-pointer transition-colors text-blue-600 hover:text-blue-700"
                    onClick={() => {
                      navigate("/login");
                      setShowUserMenu(false);
                    }}
                  >
                    <LogIn className="w-4 h-4" />
                    <span className="text-sm font-medium">Login</span>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default DirectoryHeader;