import React from 'react' 
import logo from "@/assets/images/logo.png"
import Image from 'next/image'
import Link from 'next/link'


function Footer() {
    const currentyear= new Date().getFullYear()
  return (
     <footer className="bg-gray-200 py-4 mt-24">

      <div className="container mx-auto flex flex-col md:flex-row items-center justify-between px-4">
        {/* Logo */}
        <Link href="/">
        <div className="mb-4 md:mb-0">
          <Image src={logo} alt="Logo" className="h-8 w-auto" />
        </div>
        </Link>

        {/* Links */}
        <div className="flex flex-wrap justify-center md:justify-start mb-4 md:mb-0">
          <ul className="flex space-x-4">
            <li>
              <Link href="/properties" className="text-gray-700 hover:text-gray-900">
                Properties
              </Link>
            </li>
            <li>
              <Link href="/terms" className="text-gray-700 hover:text-gray-900">
                Terms of Service
              </Link>
            </li>
          </ul>
        </div>

        {/* Copyright */}
        <div>
          <p className="text-sm text-gray-500 mt-2 md:mt-0">
            &copy; {currentyear} PropertyPulse. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer