import { NavLink as RouterNavLink } from "react-router-dom";

import React from 'react'

const NavLink = ({ to, children }) => {
  return (
    <RouterNavLink
      to={to.startsWith('/') ? to : `/dashboard/${to}`}
      className={({ isActive }) =>
        `px-4 py-2 text-sm font-medium rounded-md transition-colors ${
          isActive
            ? 'bg-amber-100 text-amber-900 font-semibold shadow-sm dark:bg-amber-500/20 dark:text-amber-300'
            : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100 dark:text-slate-300 dark:hover:text-white dark:hover:bg-slate-800'
        }`} 
    >
      {children}
    </RouterNavLink>
  );
};


export default NavLink
