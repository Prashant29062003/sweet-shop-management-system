import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useUI } from "../context/UIContext";
import { NavLink, Button, Badge } from "../components";
import { PERMISSIONS } from "../constants/permissions";
import { useCart } from "../context";

const Navbar = () => {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useUI();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const userData = user?.user ? user.user : (user || {});
  const permissions = userData.permissions || [];
  const isGuest = !user;

  const { cartItems } = useCart();

  const NavItems = () => (
    <>
      {/* Admin/Staff Only */}
      {permissions.includes(PERMISSIONS.VIEW_INVENTORY) && (
        <NavLink to="/dashboard/inventory">Inventory</NavLink>
      )}

      {/* Admin Only */}
      {permissions.includes(PERMISSIONS.MANAGE_USERS) && (
        <>
          <NavLink to="/dashboard/admin">Admin Home</NavLink>
          <NavLink to="/dashboard/all-payments">Global Payments</NavLink>
          <NavLink to="/dashboard/users">Users List</NavLink>
        </>
      )}

      {/* Everyone */}
      <NavLink to="/dashboard/sweets">Sweets</NavLink>

      {!permissions.includes(PERMISSIONS.MANAGE_USERS) && (
        <>
          <div className="relative inline-flex">
            <NavLink to="/dashboard/basket" className="p-2">
              Cart 🛒
              {cartItems.length > 0 && (
                <span className="absolute -top-2 -right-3 bg-red-500 text-white text-[10px] rounded-full px-1.5 py-0.5">
                  {cartItems.reduce((a, b) => a + b.quantity, 0)}
                </span>
              )}
            </NavLink>
          </div>
          <NavLink to="/dashboard/my-payments">My Orders</NavLink>
        </>
      )}
    </>
  );

  return (
    <nav className="bg-background dark:bg-card border-b border-border shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Logo & Desktop Nav */}
          <div className="flex items-center">
            <span className="text-3xl mr-2">🍬</span>
            <h1 className={`text-xl font-bold mr-8 text-amber-700 dark:text-amber-400`}>
              Sweet Shop
            </h1>
            <div className="hidden md:flex space-x-2">
              {isGuest ? (
                <>
                  <NavLink to="/sweets">Sweets</NavLink>
                </>
              ) : (
                <NavItems />
              )}
            </div>
          </div>
          {/* Right Side Info */}
          <div className="hidden md:flex items-center space-x-4">
            {isGuest ? (
              <div className="flex items-center gap-2">
                <NavLink to="/login">Login</NavLink>
                <Button size="sm" onClick={() => (window.location.href = "/register")}>
                  Sign Up
                </Button>
              </div>
            ) : (
              <>
                <div className="flex items-center gap-2">
                  <Badge>{userData.username}</Badge>
                  <Badge variant="info">{String(userData.role || "").toUpperCase()}</Badge>
                </div>
                <Button variant="danger" size="sm" onClick={logout}>
                  Logout
                </Button>
                {/* Dark mode toggle */}
                <button
                  onClick={toggleTheme}
                  aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
                  className="p-2 rounded-md bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-amber-400 dark:hover:bg-slate-700 transition-colors"
                  title={theme === "light" ? "Dark mode" : "Light mode"}
                >
                  {theme === "dark" ? (
                    <svg className="h-5 w-5 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                    </svg>
                  ) : (
                    <svg className="h-5 w-5 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                    </svg>
                  )}
                </button>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-amber-400 dark:hover:bg-slate-700 focus:outline-none p-1 rounded-md transition-colors"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {isMobileMenuOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Sidebar/Menu overlay */}
      {isMobileMenuOpen && (
        <div className={`md:hidden border-b border-border px-4 pt-2 pb-4 space-y-2 flex flex-col shadow-inner bg-white dark:bg-slate-900`}>
          {isGuest ? (
            <>
              <NavLink to="/sweets">Sweets</NavLink>
              <NavLink to="/login">Login</NavLink>
              <NavLink to="/register">Signup</NavLink>
            </>
          ) : (
            <>
              <NavItems />
              <hr className="border-border" />
              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-muted-foreground">{userData.email}</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={toggleTheme}
                    aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
                    className="p-1 rounded-md bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-slate-800 dark:text-amber-400 dark:hover:bg-slate-700 transition-colors"
                  >
                    {theme === "dark" ? (
                      <svg className="h-4 w-4 text-yellow-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                      </svg>
                    ) : (
                      <svg className="h-4 w-4 text-amber-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                      </svg>
                    )}
                  </button>
                  <Button variant="danger" size="sm" onClick={logout}>
                    Logout
                  </Button>
                </div>
              </div>
            </>
          )}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
