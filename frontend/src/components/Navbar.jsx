
import { useState } from "react";
import { Link } from "react-router-dom";

import {
  Sprout,
  Menu,
  X,
  ArrowRight,
  LayoutDashboard,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const { user, isAuthenticated, loading } = useAuth();

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "Features", href: "#features" },
    { name: "About Us", href: "#about" },
    { name: "Contact", href: "#contact" },
  ];

  const dashboardPath =
    user?.role === "farmer"
      ? "/farmer/dashboard"
      : "/buyer/dashboard";

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-brand-surface/95 backdrop-blur-md border-b border-brand-border">

      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between h-20">

          {/* Logo */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex items-center gap-2"
          >
            <div className="bg-green-500/10 p-2 rounded-xl">
              <Sprout
                size={30}
                className="text-brand-accent"
              />
            </div>

            <span className="text-xl sm:text-2xl font-bold">
              Agri
              <span className="text-brand-accent">
                -Connect
              </span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-slate-300 hover:text-brand-accent font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}

          </div>

          {/* Desktop Authentication Buttons */}
          <div className="hidden lg:flex items-center gap-4">

            {!loading && (
              isAuthenticated ? (

                <Link
                  to={dashboardPath}
                  className="flex items-center gap-2 bg-brand-primary hover:bg-green-700 px-5 py-3 rounded-lg font-medium transition-colors"
                >
                  <LayoutDashboard size={18} />
                  Dashboard
                </Link>

              ) : (

                <>
                  <Link
                    to="/login"
                    className="text-slate-300 hover:text-white font-medium"
                  >
                    Login
                  </Link>

                  <Link
                    to="/register"
                    className="flex items-center gap-2 bg-brand-primary hover:bg-green-700 px-5 py-3 rounded-lg font-medium transition-colors"
                  >
                    Get Started
                    <ArrowRight size={18} />
                  </Link>
                </>

              )
            )}

          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 text-slate-300 hover:text-white"
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={isMenuOpen}
            aria-controls="mobile-navigation"
          >
            {isMenuOpen ? (
              <X size={28} />
            ) : (
              <Menu size={28} />
            )}
          </button>

        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div
            id="mobile-navigation"
            className="lg:hidden border-t border-brand-border py-5"
          >

            <div className="flex flex-col gap-4">

              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={closeMenu}
                  className="text-slate-300 hover:text-brand-accent px-3 py-2 rounded-lg hover:bg-brand-card"
                >
                  {link.name}
                </a>
              ))}

              <div className="border-t border-brand-border pt-4 flex flex-col gap-3">

                {!loading && (
                  isAuthenticated ? (

                    <Link
                      to={dashboardPath}
                      onClick={closeMenu}
                      className="flex items-center justify-center gap-2 bg-brand-primary py-3 rounded-lg font-medium"
                    >
                      <LayoutDashboard size={18} />
                      Dashboard
                    </Link>

                  ) : (

                    <>
                      <Link
                        to="/login"
                        onClick={closeMenu}
                        className="border border-brand-border text-center py-3 rounded-lg"
                      >
                        Login
                      </Link>

                      <Link
                        to="/register"
                        onClick={closeMenu}
                        className="bg-brand-primary text-center py-3 rounded-lg font-medium"
                      >
                        Get Started
                      </Link>
                    </>

                  )
                )}

              </div>

            </div>

          </div>
        )}

      </nav>

    </header>
  );
}

export default Navbar;
