"use client"
import Link from "next/link"
import Image from "next/image"
import { useState } from "react"
import { Menu, X } from "lucide-react"


export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="flex items-center justify-between h-16">

          {/* LOGO */}
          <Link href="/" className="flex items-center gap-2">

            <Image
              src="/land_focus.png"
              alt="Logo"
              width={40}
              height={40}
              className="object-contain"
            />

            <span className="font-bold text-blue-600 text-xl">
              LANDFOCUS
            </span>

          </Link>

          {/* DESKTOP MENU */}
          <div className="hidden md:flex items-center space-x-6 text-gray-700 font-medium">

            <Link href="/" className="hover:text-blue-600">
              Home
            </Link>

            <Link href="/properties" className="hover:text-blue-600">
              All Properties
            </Link>

            {/* Categories dropdown */}
            <div className="relative group">

              <span className="cursor-pointer hover:text-blue-600">
                Categories
              </span>

              <div className="absolute hidden group-hover:block bg-white shadow-lg rounded-lg mt-2 w-40">

                <Link
                  href="/category/houses"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Houses
                </Link>

                <Link
                  href="/category/plots"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Plots
                </Link>

                <Link
                  href="/category/farms"
                  className="block px-4 py-2 hover:bg-gray-100"
                >
                  Farms
                </Link>

              </div>

            </div>

          </div>

          {/* AUTH BUTTONS */}
          <div className="hidden md:flex space-x-3">

            <Link
              href="/login"
              className="px-4 py-2 border border-blue-600 text-blue-600 rounded-lg"
            >
              Login
            </Link>

            <Link
              href="/register"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg"
            >
              Register
            </Link>

          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            className="md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24}/> : <Menu size={24}/>}
          </button>

        </div>

      </div>

      {/* MOBILE MENU */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t">

          <Link
            href="/"
            className="block px-4 py-3 border-b"
          >
            Home
          </Link>

          <Link
            href="/properties"
            className="block px-4 py-3 border-b"
          >
            All Properties
          </Link>

          <Link
            href="/category/houses"
            className="block px-4 py-3 border-b"
          >
            Houses
          </Link>

          <Link
            href="/category/plots"
            className="block px-4 py-3 border-b"
          >
            Plots
          </Link>

          <Link
            href="/category/farms"
            className="block px-4 py-3 border-b"
          >
            Farms
          </Link>

          <div className="flex gap-3 p-4">

            <Link
              href="/login"
              className="flex-1 text-center border border-blue-600 text-blue-600 py-2 rounded-lg"
            >
              Login
            </Link>

            <Link
              href="/register"
              className="flex-1 text-center bg-blue-600 text-white py-2 rounded-lg"
            >
              Register
            </Link>

          </div>

        </div>
      )}

    </nav>
  )
}