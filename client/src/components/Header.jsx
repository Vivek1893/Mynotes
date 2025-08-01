// eslint-disable-next-line no-unused-vars
import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaSearch } from "react-icons/fa";
import { MdOutlineFileUpload } from "react-icons/md";
import { GiHamburgerMenu } from "react-icons/gi";
import { useDispatch, useSelector } from "react-redux";
// eslint-disable-next-line no-unused-vars
import { removeUserData } from "../Redux/slices/user-slice";


const Navbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const isAuthenticated = useSelector((state) => state.user.isAuthenticated);

  const handleLogout = () => {
    dispatch(removeUserData());
    navigate("/");
  };

  return (
    <header className="flex h-[80px] items-center justify-center px-9 shadow-md bg-gray-900">

      <div className="mx-5 flex w-full max-w-[1550px] items-center justify-between">
        
        {/* Logo Section */}
        <div className="flex h-[40px] w-[90px] items-center">
          <img src="/logo.png" alt="Logo" className="h-auto w-full object-contain" />
        </div>

        {/* Nav Links Centered */}
        <div className="hidden md:flex md:flex-grow md:justify-center md:gap-6 font-semibold text-white">
          <Link to="/" className="hover:text-yellow-300 transition duration-200">
            Home
          </Link>
          <Link to="/about" className="hover:text-yellow-300 transition duration-200">
            About
          </Link>
          <Link to="/contact" className="hover:text-yellow-300 transition duration-200">
            Contact Us
          </Link>
        </div>

        {/* Authentication & Icons Section */}
        <div className="hidden md:flex md:items-center md:gap-4">
          {isAuthenticated ? (
            <>
              <Link to="/search">
                <FaSearch className="text-xl cursor-pointer text-white hover:text-yellow-300 transition duration-200" />
              </Link>
              <Link to="/upload">
                <MdOutlineFileUpload className="text-2xl cursor-pointer text-white hover:text-yellow-300 transition duration-200" />
              </Link>
              <Link to="/profile">
                <button className="rounded-xl bg-white px-5 py-2 font-semibold text-blue-600 hover:bg-gray-200 transition duration-200">
                  Profile
                </button>
              </Link>
              <button
                className="rounded-xl bg-red-500 px-5 py-2 font-semibold text-white hover:bg-red-600 transition duration-200"
                onClick={handleLogout}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">
                <button className="rounded-xl bg-white px-5 py-2 font-semibold text-blue-600 hover:bg-gray-200 transition duration-200">
                  Login
                </button>
              </Link>
              <Link to="/signup">
                <button className="rounded-xl bg-green-500 px-5 py-2 font-semibold text-white hover:bg-green-600 transition duration-200">
                  Signup
                </button>
              </Link>
            </>
          )}
        </div>

        {/* Mobile Menu Icon */}
        <GiHamburgerMenu className="text-xl text-white md:hidden cursor-pointer" />
      </div>
    </header>
  );
};

export default Navbar;
