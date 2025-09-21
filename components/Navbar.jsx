"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/images/logo-white.png";
import profileDefault from "@/assets/images/profile.png";
import { FaGoogle, FaBell } from "react-icons/fa";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [isloggedin, setisloggedin] = useState(true);

  const pathname = usePathname();

  const links = [
    { href: "/", label: "Home" },
    { href: "/properties", label: "Properties" },
    { href: "/properties/add", label: "Add Property" },
  ];

  return (
    <nav className="bg-blue-700 border-b border-blue-500">
      <div className="mx-auto max-w-7xl px-2 sm:px-6 lg:px-8">
        <div className="relative flex h-20 items-center justify-between">
          {/* Mobile menu button */}
          <div className="absolute inset-y-0 left-0 flex items-center md:hidden">
            <button
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              className="relative inline-flex items-center justify-center rounded-md p-2 text-gray-400 hover:bg-gray-700 hover:text-white focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white"
            >
              <span className="sr-only">Open main menu</span>
              <svg
                className="block h-6 w-6"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="1.5"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d={
                    mobileOpen
                      ? "M6 18L18 6M6 6l12 12" // X icon
                      : "M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" // Hamburger
                  }
                />
              </svg>
            </button>
          </div>

          {/* Logo and desktop menu */}
          <div className="flex flex-1 items-center justify-center md:items-stretch md:justify-start">
            <Link href="/" className="flex flex-shrink-0 items-center">
              <Image className="h-10 w-auto" src={logo} alt="PropertyPulse" />
              <span className="hidden md:block text-white text-2xl font-bold ml-2">
                PropertyPulse
              </span>
            </Link>
            <div className="hidden md:ml-6 md:block">
             {isloggedin && (<div className="flex space-x-2">
                {links.map(({ href, label }) => (
                  <Link
                    key={href}
                    href={href}
                    className={`rounded-md px-3 py-2 ${
                      pathname === href
                        ? "bg-black text-white"
                        : "text-white hover:bg-gray-900"
                    }`}
                  >
                    {label}
                  </Link>
                ))}
              </div>
            )}
              
            </div>
          </div>

          {/* Right side (desktop) */}
          <div className="absolute inset-y-0 right-0 flex items-center pr-2 gap-2 md:static md:inset-auto md:ml-6 md:pr-0">
            {/* Login */}
           {!isloggedin && ( <div className="hidden md:flex items-center text-white border border-white hover:bg-black p-2 rounded-lg cursor-pointer">
              <FaGoogle className="mr-2" />
              <span>Login or Register</span>
            </div>)}

            {/* Notifications */}
           {isloggedin && (
            <div className="flex gap-2 items-center justify-center ">
               <div className="relative">
              <FaBell className="text-white w-6 h-6" />
              <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs font-bold rounded-full px-1.5 py-0.5">
                2
              </span>
            </div>

            {/* Profile dropdown */}
            <div className="relative ml-3 block">
              <button
                type="button"
                onClick={() => setProfileOpen(!profileOpen)}
                className="relative flex rounded-full bg-gray-800 text-sm focus:outline-none focus:ring-2 focus:ring-white focus:ring-offset-2 focus:ring-offset-gray-800"
              >
                <span className="sr-only">Open user menu</span>
                <Image
                  className="h-8 w-8 rounded-full"
                  src={profileDefault}
                  alt=""
                />
              </button>

              {profileOpen && (
                <div className="absolute right-0 z-10 mt-2 w-48 origin-top-right rounded-md bg-white py-1 shadow-lg ring-1 ring-black ring-opacity-5">
                  <Link
                    href="/profile"
                    className="block px-4 py-2 text-sm text-gray-700"
                  >
                    Your Profile
                  </Link>
                  <Link
                    href="/saved-properties"
                    className="block px-4 py-2 text-sm text-gray-700"
                  >
                    Saved Properties
                  </Link>
                  <button className="block px-4 py-2 text-sm text-gray-700 w-full text-left">
                    Sign Out
                  </button>
                </div>
              )}
            </div>
            </div>
           )}
           
           
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen &&  (
       
      <div className="">
         <div className="md:hidden px-2 pb-3 pt-2 space-y-1">
          
         {isloggedin && ( <div className="">
             {links.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`block rounded-md px-3 py-2 text-base font-medium ${
                pathname === href
                  ? "bg-black text-white"
                  : "text-white hover:bg-gray-900"
              }`}
            >
              {label}
            </Link>
          ))}
          </div>)}
         

          {/* Right-side elements in mobile */}
         {!isloggedin && ( <div className="flex flex-col gap-4 mt-4">
            {/* Login */}
            <button className="flex items-center justify-center text-white bg-gray-700 hover:bg-gray-900 rounded-md px-3 py-2 w-full">
              <FaGoogle className="mr-2" />
              <span>Login or Register</span>
            </button>

          
            
          </div>)}
        </div>
      </div>
      )}
    </nav>
  );
};

export default Navbar;
