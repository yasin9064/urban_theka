"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);

  const navLinks = [
    { name: "Home", href: "/#home" },
    { name: "About", href: "#about" },
    { name: "Menu", href: "#menu" },
    { name: "Services", href: "#services" },
    { name: "Gallery", href: "#gallery" },
    { name: "Reviews", href: "#reviews" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-stone-200">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <Link href="/#home" className="flex items-center gap-3 text-2xl font-bold text-amber-900 tracking-tighter">
          <Image
            src="/images/Logo%20UT.png"
            alt="Urban Theka Logo"
            width={36}
            height={36}
            className="rounded-md"
            priority
          />
          <span>
            Urban Theka<span className="text-amber-600">.</span>
          </span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex gap-6 font-medium text-stone-600">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className="hover:text-amber-900 transition"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Button */}
        <div className="hidden md:block">
          <button className="bg-amber-900 text-white px-6 py-2 rounded-full font-medium hover:bg-amber-800 transition shadow-md hover:shadow-lg">
            Order Now
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-stone-800 p-2"
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-stone-200 shadow-xl py-4 px-4 flex flex-col gap-4 animate-in slide-in-from-top-5 duration-200">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              href={link.href} 
              className="text-lg font-medium text-stone-600 hover:text-amber-900 py-2 border-b border-stone-100 last:border-0"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <button className="w-full bg-amber-900 text-white px-4 py-3 rounded-xl font-medium hover:bg-amber-800 transition mt-2">
            Order Now
          </button>
        </div>
      )}
    </nav>
  );
}
