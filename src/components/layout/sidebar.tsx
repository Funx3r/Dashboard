import React from "react";
import { NavLink } from "react-router-dom";

const Sidebar: React.FC = () => {
  return (
    <aside className="w-64 h-screen bg-gradient-to-b from-slate-900 to-teal-700 text-white p-4">
      <div className="font-bold text-xl mb-6">SIMJUR</div>

      <nav className="space-y-4">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `flex items-center gap-2 ${isActive ? "text-teal-300 font-semibold" : "text-white"}`
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/pengajuan"
          className={({ isActive }) =>
            `flex items-center gap-2 ${isActive ? "text-teal-300 font-semibold" : "text-white"}`
          }
        >
          Pengajuan Kegiatan
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
