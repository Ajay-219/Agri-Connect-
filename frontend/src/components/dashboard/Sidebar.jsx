
import {
  Sprout,
  LogOut,
  X,
  ShoppingCart,
} from "lucide-react";

import {
  Link,
  NavLink,
  useNavigate,
} from "react-router-dom";

import { useAuth } from "../../context/AuthContext";

import { getNavigation } from "../../config/navigation";

function Sidebar({ isOpen, onClose }) {

  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const navigation = getNavigation(user.role);

  const RoleIcon =
    user.role === "farmer" ? Sprout : ShoppingCart;

  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <>

      {/* Mobile Overlay */}
      {isOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        id="dashboard-sidebar"
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-brand-surface border-r border-brand-border flex flex-col transition-transform duration-300 motion-reduce:transition-none lg:visible lg:translate-x-0 ${
          isOpen
            ? "visible translate-x-0"
            : "invisible -translate-x-full"
        }`}
      >

        {/* Logo */}
        <div className="h-20 shrink-0 flex items-center justify-between px-5 border-b border-brand-border">

          <Link
            to="/"
            className="flex items-center gap-2"
          >

            <Sprout
              size={30}
              className="text-brand-accent"
            />

            <span className="text-xl font-bold">

              Agri
              <span className="text-brand-accent">
                -Connect
              </span>

            </span>

          </Link>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="lg:hidden text-brand-muted"
          >
            <X size={24} />
          </button>

        </div>

        {/* Workspace Information */}
        <div className="p-4">

          <div className="flex items-center gap-3 bg-brand-card border border-brand-border rounded-xl p-3">

            <div className="shrink-0 w-10 h-10 rounded-lg bg-green-500/10 flex items-center justify-center">

              <RoleIcon
                size={22}
                className="text-brand-accent"
              />

            </div>

            <div>

              <p className="text-xs text-brand-muted">
                Workspace
              </p>

              <p className="text-sm font-semibold capitalize">
                {user.role} Portal
              </p>

            </div>

          </div>

        </div>

        {/* Navigation Menu */}
        <nav
          aria-label="Dashboard navigation"
          className="flex-1 min-h-0 overflow-y-auto px-3 pb-4"
        >

          <p className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-brand-muted">
            Main Menu
          </p>

          <div className="space-y-1">

            {navigation.map((item) => {

              const Icon = item.icon;

              return (

                <NavLink
                  key={item.path}
                  to={`/${user.role}/${item.path}`}
                  end={item.path === "dashboard"}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `relative flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? "bg-green-500/10 text-brand-accent"
                        : "text-brand-muted hover:bg-brand-card hover:text-brand-text"
                    }`
                  }
                >

                  {({ isActive }) => (

                    <>

                      {isActive && (

                        <span className="absolute left-0 top-2 bottom-2 w-1 bg-brand-accent rounded-r-full" />

                      )}

                      <Icon
                        size={20}
                        className="shrink-0"
                      />

                      <span>{item.label}</span>

                    </>

                  )}

                </NavLink>

              );
            })}

          </div>

        </nav>

        {/* Logout Section */}
        <div className="shrink-0 p-4 border-t border-brand-border">

          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-400 hover:bg-red-500/10 text-sm font-medium transition-colors"
          >

            <LogOut size={20} />

            Logout

          </button>

        </div>

      </aside>

    </>
  );
}

export default Sidebar;
