
import { Link } from "react-router-dom";

import {
  Sprout,
  Mail,
  Globe,
  Leaf,
  ArrowUpRight,
  ArrowUp,
  LayoutDashboard,
} from "lucide-react";

import { useAuth } from "../context/AuthContext";

const quickLinks = [
  {
    name: "Home",
    href: "#home",
  },
  {
    name: "Features",
    href: "#features",
  },
  {
    name: "About Us",
    href: "#about",
  },
  {
    name: "Why Choose Us",
    href: "#why-choose-us",
  },
];

const platformLinks = [
  {
    name: "Farmer Registration",
    path: "/register?role=farmer",
  },
  {
    name: "Buyer Registration",
    path: "/register?role=buyer",
  },
  {
    name: "Login",
    path: "/login",
  },
];

function Footer() {

  const currentYear = new Date().getFullYear();

  const { user, isAuthenticated, loading } = useAuth();

  const dashboardPath =
    user?.role === "farmer"
      ? "/farmer/dashboard"
      : "/buyer/dashboard";

  return (
    <footer
      id="contact"
      className="scroll-mt-20 bg-brand-dark border-t border-brand-border"
    >

      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-16">

        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 pb-12">

          {/* Column 1 - Brand Information */}
          <div>

            <Link
              to="/"
              className="inline-flex items-center gap-3"
            >

              <div className="p-2 rounded-xl bg-green-500/10">

                <Sprout
                  size={30}
                  className="text-brand-accent"
                />

              </div>

              <span className="text-2xl font-bold">

                Agri

                <span className="text-brand-accent">
                  -Connect
                </span>

              </span>

            </Link>

            <p className="text-brand-muted text-sm leading-relaxed mt-5">

              Connecting farmers. Cultivating the future.
              Building a smarter agricultural ecosystem
              through innovation, technology and
              direct connectivity.

            </p>

            <div className="flex items-center gap-2 mt-6">

              <Leaf
                size={18}
                className="text-brand-accent"
              />

              <span className="text-brand-accent text-sm font-medium">

                Growing Together

              </span>

            </div>

          </div>

          {/* Column 2 - Quick Links */}
          <div>

            <h3 className="text-lg font-semibold mb-6">

              Quick Links

            </h3>

            <ul className="space-y-4">

              {quickLinks.map((link) => (

                <li key={link.name}>

                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-brand-muted hover:text-brand-accent text-sm transition-colors"
                  >

                    <span>{link.name}</span>

                    <ArrowUpRight
                      size={14}
                      className="opacity-0 group-hover:opacity-100 transition-opacity"
                    />

                  </a>

                </li>

              ))}

            </ul>

          </div>

          {/* Column 3 - Platform Links */}
          <div>

            <h3 className="text-lg font-semibold mb-6">

              Platform

            </h3>

            {!loading && (

              <ul className="space-y-4">

                {isAuthenticated ? (

                  <li>

                    <Link
                      to={dashboardPath}
                      className="inline-flex items-center gap-2 text-brand-muted hover:text-brand-accent text-sm transition-colors"
                    >

                      <LayoutDashboard size={16} />

                      My Dashboard

                    </Link>

                  </li>

                ) : (

                  platformLinks.map((link) => (

                    <li key={link.name}>

                      <Link
                        to={link.path}
                        className="group inline-flex items-center gap-2 text-brand-muted hover:text-brand-accent text-sm transition-colors"
                      >

                        <span>{link.name}</span>

                        <ArrowUpRight
                          size={14}
                          className="opacity-0 group-hover:opacity-100 transition-opacity"
                        />

                      </Link>

                    </li>

                  ))

                )}

              </ul>

            )}

          </div>

          {/* Column 4 - Contact Information */}
          <div>

            <h3 className="text-lg font-semibold mb-6">

              Contact Us

            </h3>

            <div className="space-y-5">

              <div className="flex items-start gap-3">

                <Mail
                  size={19}
                  className="shrink-0 text-brand-accent"
                />

                <div>

                  <p className="text-sm font-medium">
                    Email Support
                  </p>

                  <p className="text-brand-muted text-sm mt-1">

                    Contact details coming soon.

                  </p>

                </div>

              </div>

              <div className="flex items-start gap-3">

                <Globe
                  size={19}
                  className="shrink-0 text-brand-accent"
                />

                <p className="text-brand-muted text-sm leading-relaxed">

                  Built for the agricultural community.

                </p>

              </div>

            </div>

          </div>

        </div>

        {/* Bottom Footer */}
        <div className="border-t border-brand-border py-6 flex flex-col sm:flex-row items-center justify-between gap-4">

          <p className="text-brand-muted text-sm text-center">

            © {currentYear} Agri-Connect.
            All rights reserved.

          </p>

          <div className="flex items-center gap-4">

            <span className="flex items-center gap-2 text-brand-muted text-sm">

              <Leaf
                size={16}
                className="text-brand-accent"
              />

              Built for Agriculture

            </span>

            {/* Back to Top */}
            <a
              href="#home"
              aria-label="Back to top"
              title="Back to top"
              className="w-10 h-10 rounded-lg bg-brand-card border border-brand-border hover:bg-green-600 hover:border-green-600 flex items-center justify-center transition-colors"
            >

              <ArrowUp size={20} />

            </a>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;
