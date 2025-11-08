"use client";
import { useState } from "react";
import { TiWeatherPartlySunny } from "react-icons/ti";
import { HiMenu } from "react-icons/hi";

export default function TopBar({ handleSearch }) {
  const [city, setCity] = useState("");
  const [open, setOpen] = useState(false);

  return (
    <div className="flex flex-col md:flex-row items-center justify-between bg-gradient-to-r from-blue-400 to-sky-600 p-4 text-white shadow-md rounded-lg">
      {/* Logo + Menu Icon (Mobile Only) */}
      <div className="flex items-center justify-between w-full md:w-auto mb-3 md:mb-0">
        <div className="flex items-center gap-2">
          <TiWeatherPartlySunny className="text-4xl" />
          <h1 className="text-3xl font-extrabold tracking-wide">ElTaqs</h1>
        </div>

        {/* Menu Icon */}
        <HiMenu
          className="text-4xl md:hidden text-yellow-300 cursor-pointer"
          onClick={() => setOpen(!open)}
        />
      </div>

      {/* Desktop Search */}
      <div className="hidden md:flex items-center gap-2">
        <input
          type="text"
          placeholder="Search city..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
          className="p-2 w-full md:w-64 rounded-md text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-300"
        />
        <button
          onClick={() => handleSearch(city)}
          className="px-4 py-2 bg-yellow-400 text-gray-800 font-semibold rounded-md hover:bg-yellow-300 transition"
        >
          Search
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {open && (
        <div className="flex flex-col md:hidden w-full gap-3 mt-3">
          <input
            type="text"
            placeholder="Search city..."
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="p-2 w-full rounded-md text-gray-800 focus:outline-none focus:ring-2 focus:ring-yellow-300"
          />
          <button
            onClick={() => handleSearch(city)}
            className="px-4 py-2 bg-yellow-400 text-gray-800 font-semibold rounded-md hover:bg-yellow-300 transition"
          >
            Search
          </button>
        </div>
      )}
    </div>
  );
}
