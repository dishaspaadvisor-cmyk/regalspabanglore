"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const menus = [
  {
    title: "Home",
    href: "/",
  },
  {
    title: "About",
    href: "/about",
  },
  {
    title: "Services",
    href: "/services",
  },
    {
    title: "Offers",
    href: "/offers",
  },
  {
    title: "Gallery",
    href: "/gallery",
  },
  {
    title: "Contact",
    href: "/contact",
  },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">

      <nav className="max-w-7xl mx-auto px-6 h-25 flex items-center justify-between">

        {/* Logo */}

        <Link href="/" className="flex items-center gap-3">

          <Image
            src="/logo/REGAL SPA BANGOLORE FAVBAR .png"
            alt="Luxury Spa Logo"
            width={300}
            height={305}
            priority
          />

        </Link>

        {/* Desktop Menu */}

        <ul className="hidden md:flex gap-10 text-black font-medium">

          {menus.map((item) => (
            <li key={item.title}>
              <Link
                href={item.href}
                className="hover:text-[#e9b832] transition"
              >
                {item.title}
              </Link>
            </li>
          ))}

        </ul>

        {/* Mobile */}

        <button
          className=" text-black hover:text-amber-500  md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>

      </nav>

      {open && (
        <div className="md:hidden bg-white hover:text-amber-500  text-black ">

          {menus.map((item) => (
            <Link
              key={item.title}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block px-6 py-4    hover:bg-amber-200 hover:bg-pink-50"
            >
              {item.title}
            </Link>
          ))}

        </div>
      )}

    </header>
  );
}