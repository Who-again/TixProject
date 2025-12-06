"use client"; // 1. Required for interactivity (onClick)

import { useState } from "react"; // Import state for the menu toggle
import { Button } from "@/components/ui/button";
import Link from "next/link";
// Using standard SVG icons to avoid needing extra libraries
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false); // State to handle menu open/close

  return (
    <div className="">
      <div className="sticky top-0 z-50 text-black w-full border-b-1 bg-white/80 backdrop-blur-sm">
        <div className="container mx-auto flex items-center justify-between px-4 md:px-12 py-2 h-18 font-bold">
          {/* LOGO */}
          <a href="/">
            <img src="/TixLogo.png" alt="Tix Logo" className="h-15 w-15" />
          </a>

          {/* DESKTOP MENU: CENTER (Hidden on mobile, flex on md+) */}
          <div className="hidden md:flex items-center justify-center gap-8 font-semibold">
            <a href="featuresdontexistyetlmao" className="hover:text-gray-600">
              Features
            </a>
            <a href="industriesthingy" className="hover:text-gray-600">
              Industries
            </a>
            <a href="howmuchrobuxdoesitcost" className="hover:text-gray-600">
              Pricing
            </a>
            <a href="iwannabuytickets" className="hover:text-gray-600">
              Buy Tickets
            </a>
          </div>

          {/* DESKTOP MENU: RIGHT (Hidden on mobile, flex on md+) */}
          <div className="hidden md:flex items-center justify-center gap-4 font-semibold">
            <a href="ineedhelphere" className="hover:text-gray-600">
              Support
            </a>
            <Button asChild size="sm" variant="transparent">
              <Link href="/login">Login</Link>
            </Button>
          </div>

          {/* MOBILE HAMBURGER BUTTON (Visible on mobile, hidden on md+) */}
          <button
            className="md:hidden p-2 text-black"
            onClick={() => setIsOpen(!isOpen)}
          >
            {/* Toggle between Hamburger (Menu) and X (Close) icon */}
            {isOpen ? (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-8 h-8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            ) : (
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-8 h-8"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            )}
          </button>
        </div>

        {/* MOBILE MENU DROPDOWN (Conditionally rendered) */}
        {isOpen && (
          <div className="md:hidden bg-white border-t p-4 flex flex-col gap-4 text-center shadow-lg absolute w-full left-0 top-full font-semibold">
            <a
              href="featuresdontexistyetlmao"
              className="block py-2 hover:bg-gray-100 rounded"
            >
              Features
            </a>
            <a
              href="industriesthingy"
              className="block py-2 hover:bg-gray-100 rounded"
            >
              Industries
            </a>
            <a
              href="howmuchrobuxdoesitcost"
              className="block py-2 hover:bg-gray-100 rounded"
            >
              Pricing
            </a>
            <a
              href="iwannabuytickets"
              className="block py-2 hover:bg-gray-100 rounded"
            >
              Buy Tickets
            </a>
            <hr />
            <a
              href="ineedhelphere"
              className="block py-2 hover:bg-gray-100 rounded"
            >
              Support
            </a>
            <div className="flex justify-center pt-2">
              <Button
                asChild
                variant="transparent"
                size="sm"
                className="w-full"
              >
                <Link href="/login">Login</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
