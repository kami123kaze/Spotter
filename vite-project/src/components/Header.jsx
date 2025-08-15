import React from "react";

 function Header() {
  return (
    <div className="w-full bg-white shadow-md">
      <div className="w-full flex justify-between items-center px-6 py-4">
        {/* Logo on the  left */}
        <div className="text-2xl font-bold text-blue-600">
          Assignment
        </div>

        {/* Nav + Sign in on the far right */}
        <div className="flex items-center space-x-6">
          <nav className="flex space-x-4 text-gray-700 font-medium">
            <button className="hover:text-blue-600 transition ">Flights</button>
            <button className="hover:text-blue-600 transition">Hotels</button>
            <button className="hover:text-blue-600 transition">Cars</button>
          </nav>

          <button className="bg-blue-600 text-white px-4 py-1 rounded hover:bg-blue-700 transition whitespace-nowrap">
            Sign in
          </button>
        </div>
      </div>
    </div>
  );
}

export default Header