"use client";

import { useState } from "react";
import Link from "next/link";

const links = [
  { name: "Home", url: "/" },
  { name: "Engineering Projects", url: "/engineering-projects" },
  { name: "Education & Experience", url: "/#education" },
  { name: "Technical Skills", url: "/#skills" },
  { name: "Awards & Interests", url: "/#awards" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  return (
    <nav
      id="top"
      className="sticky top-0 z-50 bg-[#2e3134] font-sans font-semibold text-white md:fixed md:inset-x-0"
    >
      {/* Mobile menu button */}
      <div className="flex justify-end px-4 py-3 md:hidden">
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="nav-links"
          aria-label={open ? "Close menu" : "Open menu"}
          className="h-11 w-11 text-3xl leading-none"
        >
          {open ? "✕" : "☰"}
        </button>
      </div>

      {/* Links */}
      <div
        id="nav-links"
        className={`${open ? "flex" : "hidden"} flex-col items-center pb-3 text-base md:flex md:min-h-20 font-sans md:flex-row md:flex-wrap md:justify-center md:gap-x-8 md:gap-y-1 md:px-4 md:py-4 md:text-[clamp(16px,1.8vw,24px)]`}
      >
        {links.map((link) => (
          <Link
            key={link.name}
            href={link.url}
            onClick={() => setOpen(false)}
            className="w-full py-3 text-center hover:opacity-60 md:w-auto md:py-0 font-sans!"
          >
            {link.name}
          </Link>
        ))}
      </div>
    </nav>
  );
}
