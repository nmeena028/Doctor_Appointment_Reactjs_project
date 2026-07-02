import React from "react";
import { Link } from "react-router-dom";

export default function NavBar() {
  return (
    <nav className="bg-blue-900 text-white px-8 py-6 flex items-center justify-between shadow-md">
      
      {/* Logo / Title */}
      <h1 className="text-xl font-bold tracking-wide">
        Doctor Appointment System
      </h1>

      {/* Links */}
      <ul className="flex gap-6 text-bold font-medium">
        <li>
          <Link className="hover:text-gray-200 transition" to="/">
            Home
          </Link>
        </li>

        <li>
          <Link className="hover:text-gray-200 transition" to="/doctors">
            Doctors
          </Link>
        </li>

        <li>
          <Link className="hover:text-gray-200 transition" to="/about">
            About
          </Link>
        </li>
      </ul>
    </nav>
  );
}
