
import { useState, useEffect, useRef } from "react";

import {
  Menu,
  Search,
  Bell,
  BellOff,
  ChevronDown,
  User,
  LayoutDashboard,
  LogOut,
  X,
} from "lucide-react";

import {
  Link,
  useNavigate,
  useLocation,
} from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import { getNavigation } from "../../config/navigation";

import ThemeToggle from "../landing/ThemeToggle";

function DashboardHeader({
  onMenuClick,
  isSidebarOpen,
}) {

  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const location = useLocation();

  const headerRef = useRef(null);

  const [searchQuery, setSearchQuery] = useState("");

  const [activeDropdown, setActiveDropdown] =
    useState(null);

  const navigation = getNavigation(user.role);

  // Search Results
  const filteredNavigation = navigation.filter(
    (item) =>
      item.label
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase())
  );

  // Current Page
  const currentPage = navigation.find(
    (item) =>
      location.pathname ===
        `/${user.role}/${item.path}` ||
      location.pathname.startsWith(
        `/${user.role}/${item.path}/`
      )
  );

  // Close Dropdown on Outside Click
  useEffect(() => {

    const handleOutsideClick = (event) => {

      if (
        headerRef.current &&
        !headerRef.current.contains(event.target)
      ) {
        setActiveDropdown(null);
      }

    };

    const handleEscape = (event) => {

      if (event.key === "Escape") {
        setActiveDropdown(null);
      }

    };

    document.addEventListener(
      "pointerdown",
      handleOutsideClick
    );

    document.addEventListener(
      "keydown",
      handleEscape
    );

    return () => {

      document.removeEventListener(
        "pointerdown",
        handleOutsideClick
      );

      document.removeEventListener(
        "keydown",
        handleEscape
      );

    };

  }, []);

  // Close Dropdown when Route Changes
  useEffect(() => {
    setActiveDropdown(null);
    setSearchQuery("");
  }, [location.pathname]);

  const toggleDropdown = (dropdown) => {

    setActiveDropdown((previous) =>
      previous === dropdown ? null : dropdown
    );

  };

  const handleSearchNavigation = (path) => {

    navigate(`/${user.role}/${path}`);

    setSearchQuery("");

    setActiveDropdown(null);

  };

  const handleLogout = () => {

    logout();

    navigate("/login", { replace: true });

  };

  const initials = user.name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join("")
    .toUpperCase();

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-30 bg-brand-surface border-b border-brand-border"
    >

      <div className="h-20 flex items-center justify-between gap-3 px-4 sm:px-6">

        {/* Left Section */}
        <div className="flex items-center gap-3 min-w-0">

          <button
            type="button"
            onClick={onMenuClick}
            aria-label="Open sidebar"
            aria-expanded={isSidebarOpen}
            aria-controls="dashboard-sidebar"
            className="lg:hidden p-2 rounded-lg hover:bg-brand-card"
          >

            <Menu size={24} />

          </button>

          <div className="min-w-0">

            <h2 className="font-semibold text-lg truncate">

              {currentPage?.label || "Workspace"}

            </h2>

            <p className="hidden xl:block text-xs text-brand-muted">

              Manage your Agri-Connect workspace

            </p>

          </div>

        </div>

        {/* Right Section */}
        <div className="flex items-center gap-2 sm:gap-4">

          {/* Desktop Search */}
          <div className="relative hidden md:block">

            <div className="flex items-center gap-3 bg-brand-dark border border-brand-border rounded-xl px-4 py-3 w-52 xl:w-72 focus-within:border-brand-accent">

              <Search
                size={19}
                className="shrink-0 text-brand-muted"
              />

              <input
                type="search"
                aria-label="Search dashboard pages"
                placeholder="Search pages..."
                value={searchQuery}
                onFocus={() =>
                  setActiveDropdown("search")
                }
                onChange={(event) => {

                  setSearchQuery(event.target.value);

                  setActiveDropdown("search");

                }}
                onKeyDown={(event) => {

                  if (
                    event.key === "Enter" &&
                    filteredNavigation.length > 0
                  ) {

                    handleSearchNavigation(
                      filteredNavigation[0].path
                    );

                  }

                }}
                className="w-full min-w-0 bg-transparent outline-none text-sm text-brand-text placeholder:text-brand-muted"
              />

              {searchQuery && (

                <button
                  type="button"
                  aria-label="Clear search"
                  onClick={() => setSearchQuery("")}
                  className="text-brand-muted"
                >

                  <X size={16} />

                </button>

              )}

            </div>

            {/* Search Results */}
            {activeDropdown === "search" && (

              <div className="absolute top-full right-0 mt-3 w-72 bg-brand-surface border border-brand-border rounded-xl shadow-2xl overflow-hidden">

                <p className="px-4 py-3 text-xs text-brand-muted uppercase tracking-wider border-b border-brand-border">

                  Navigation Results

                </p>

                <div className="max-h-80 overflow-y-auto p-2">

                  {filteredNavigation.length > 0 ? (

                    filteredNavigation.map((item) => {

                      const Icon = item.icon;

                      return (

                        <button
                          type="button"
                          key={item.path}
                          onClick={() =>
                            handleSearchNavigation(item.path)
                          }
                          className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-left text-sm hover:bg-brand-card"
                        >

                          <Icon
                            size={18}
                            className="text-brand-accent"
                          />

                          {item.label}

                        </button>

                      );
                    })

                  ) : (

                    <p className="p-5 text-center text-sm text-brand-muted">

                      No matching pages found.

                    </p>

                  )}

                </div>

              </div>

            )}

          </div>

          {/* Mobile Search Button */}
          <button
            type="button"
            aria-label="Search pages"
            aria-expanded={activeDropdown === "mobile-search"}
            onClick={() =>
              toggleDropdown("mobile-search")
            }
            className="md:hidden p-2.5 rounded-xl hover:bg-brand-card text-brand-muted"
          >

            <Search size={22} />

          </button>

          {/* Theme Toggle */}
           <ThemeToggle />

          {/* Notifications */}
          <div className="relative">

            <button
              type="button"
              aria-label="Notifications"
              aria-expanded={activeDropdown === "notifications"}
              onClick={() =>
                toggleDropdown("notifications")
              }
              className="p-2.5 rounded-xl hover:bg-brand-card text-brand-muted"
            >

              <Bell size={22} />

            </button>

            {activeDropdown === "notifications" && (

              <div className="absolute right-0 top-full mt-4 w-60 sm:w-80 bg-brand-surface border border-brand-border rounded-xl shadow-2xl">

                <div className="p-4 border-b border-brand-border">

                  <h3 className="font-semibold">
                    Notifications
                  </h3>

                </div>

                <div className="flex flex-col items-center text-center p-7">

                  <BellOff
                    size={35}
                    className="text-brand-muted mb-4"
                  />

                  <p className="text-sm font-medium">
                    Notifications coming soon
                  </p>

                  <p className="text-xs text-brand-muted mt-2">

                    Notification services are not yet connected.

                  </p>

                </div>

              </div>

            )}

          </div>

          {/* Profile Dropdown */}
          <div className="relative">

            <button
              type="button"
              aria-label="Account options"
              aria-expanded={activeDropdown === "profile"}
              onClick={() =>
                toggleDropdown("profile")
              }
              className="flex items-center gap-3 rounded-xl p-1.5 hover:bg-brand-card"
            >

              {/* Avatar */}
              <div className="w-10 h-10 shrink-0 rounded-full bg-green-500/10 border border-green-500/30 flex items-center justify-center font-semibold text-brand-accent">

                {initials}

              </div>

              {/* User Details */}
              <div className="hidden xl:block text-left">

                <p className="text-sm font-semibold max-w-32 truncate">

                  {user.name}

                </p>

                <p className="text-xs text-brand-muted capitalize">

                  {user.role}

                </p>

              </div>

              <ChevronDown
                size={16}
                className="hidden sm:block text-brand-muted"
              />

            </button>

            {activeDropdown === "profile" && (

              <div className="absolute right-0 top-full mt-4 w-64 bg-brand-surface border border-brand-border rounded-xl shadow-2xl overflow-hidden">

                <div className="p-4 border-b border-brand-border">

                  <p className="font-semibold truncate">
                    {user.name}
                  </p>

                  <p className="text-xs text-brand-muted truncate mt-1">
                    {user.email}
                  </p>

                  <span className="inline-block mt-3 px-3 py-1 rounded-full bg-green-500/10 text-brand-accent text-xs capitalize">

                    {user.role}

                  </span>

                </div>

                <div className="p-2 space-y-1">

                  <Link
                    to={`/${user.role}/profile`}
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm hover:bg-brand-card"
                  >

                    <User size={18} />

                    My Profile

                  </Link>

                  <Link
                    to={`/${user.role}/dashboard`}
                    onClick={() => setActiveDropdown(null)}
                    className="flex items-center gap-3 px-3 py-3 rounded-lg text-sm hover:bg-brand-card"
                  >

                    <LayoutDashboard size={18} />

                    Dashboard

                  </Link>

                </div>

                <div className="p-2 border-t border-brand-border">

                  <button
                    type="button"
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-3 py-3 rounded-lg text-sm text-red-400 hover:bg-red-500/10"
                  >

                    <LogOut size={18} />

                    Logout

                  </button>

                </div>

              </div>

            )}

          </div>

        </div>

      </div>

      {/* Mobile Search Panel */}
      {activeDropdown === "mobile-search" && (

        <div className="md:hidden border-t border-brand-border p-4">

          <input
            type="search"
            aria-label="Search dashboard pages"
            placeholder="Search pages..."
            value={searchQuery}
            onChange={(event) =>
              setSearchQuery(event.target.value)
            }
            onKeyDown={(event) => {

              if (
                event.key === "Enter" &&
                filteredNavigation.length > 0
              ) {

                handleSearchNavigation(
                  filteredNavigation[0].path
                );

              }

            }}
            className="w-full bg-brand-dark border border-brand-border rounded-xl px-4 py-3 outline-none focus:border-brand-accent text-sm"
          />

          <div className="max-h-60 overflow-y-auto mt-3">

            {filteredNavigation.length > 0 ? (

              filteredNavigation.map((item) => {

                const Icon = item.icon;

                return (

                  <button
                    type="button"
                    key={item.path}
                    onClick={() =>
                      handleSearchNavigation(item.path)
                    }
                    className="w-full flex items-center gap-3 px-3 py-3 text-sm rounded-lg hover:bg-brand-card"
                  >

                    <Icon
                      size={18}
                      className="text-brand-accent"
                    />

                    {item.label}

                  </button>

                );
              })

            ) : (

              <p className="p-4 text-sm text-brand-muted">

                No matching pages found.

              </p>

            )}

          </div>

        </div>

      )}

    </header>
  );
}

export default DashboardHeader;
