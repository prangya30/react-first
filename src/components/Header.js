import { useState } from "react";
import { Link } from "react-router-dom";
import useOnlineStatus from "../utils/useOnlineStatus";

const Header = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const onlineStatus = useOnlineStatus();

  return (
    <div className="flex items-center justify-between px-6 py-4 bg-white shadow-md sticky top-0 z-50">
      
      {/* Logo - Left */}
      <div className="flex items-center gap-2">
        <span className="text-3xl">🍽️</span>
        <h1 className="text-2xl font-extrabold text-orange-500 tracking-tight">
          Food<span className="text-gray-800">App</span>
        </h1>
      </div>

      {/* Nav Links + Login - Right */}
      <div className="flex items-center gap-8 ml-auto">
        <nav>
          <ul className="flex items-center gap-8">
            <li
              aria-live="polite"
              className={`flex items-center gap-2 px-3 py-1 rounded-full text-sm font-semibold ${
                onlineStatus
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              <span
                className={`h-2.5 w-2.5 rounded-full ${
                  onlineStatus ? "bg-green-500" : "bg-red-500"
                }`}
              />
              {onlineStatus ? "Online" : "Offline"}
            </li>
            <li>
              <Link
                to="/"
                className="text-gray-600 font-semibold hover:text-orange-500 transition-colors duration-200"
              >
                Home
              </Link>
            </li>
            <li>
              <Link
                to="/about"
                className="text-gray-600 font-semibold hover:text-orange-500 transition-colors duration-200"
              >
                About Us
              </Link>
            </li>
            <li>
              <Link
                to="/contact"
                className="text-gray-600 font-semibold hover:text-orange-500 transition-colors duration-200"
              >
                Contact Us
              </Link>
            </li>
            <li>
              <Link
                to="/cart"
                className="text-gray-600 font-semibold hover:text-orange-500 transition-colors duration-200"
              >
                🛒 Cart
              </Link>
            </li>
          </ul>
        </nav>

      {/* Login / Logout - Right */}
        <div>
          {isLoggedIn ? (
            <button
              onClick={() => setIsLoggedIn(false)}
              className="px-5 py-2 rounded-full border-2 border-orange-500 text-orange-500 font-semibold hover:bg-orange-500 hover:text-white transition-all duration-200"
            >
              Logout
            </button>
          ) : (
            <button
              onClick={() => setIsLoggedIn(true)}
              className="px-5 py-2 rounded-full bg-orange-500 text-white font-semibold hover:bg-orange-600 transition-all duration-200"
            >
              Login
            </button>
          )}
        </div>
  </div>
    </div>
  );
};

export default Header;