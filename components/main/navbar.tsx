'use client';
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { NAV_LINKS, SOCIALS } from "@/constants";

export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="w-full h-[65px] fixed top-0 shadow-lg shadow-[#2A0E61]/50 bg-[#03001427] backdrop-blur-md z-50 px-10">
      {/* Navbar Container */}
      <div className="w-full h-full flex items-center justify-between m-auto px-[10px]">

        {/* Logo + Name */}
        <Link href="#about-me" className="flex items-center gap-2">

          <Image
            src="/logo2.png"
            alt="Logo"
            width={32}
            height={32}
            draggable={false}
            className="cursor-pointer rounded-full"
          />

          <span className="hidden lg:flex text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-cyan-500 text-lg font-semibold">
            Sujan Vishnumolakala
          </span>

        </Link>


        {/* Web Navbar */}
        <div className="hidden md:flex w-[700px] h-full flex-row items-center justify-between md:mr-20">
          <div className="flex items-center justify-between w-full h-auto border border-[rgba(112,66,248,0.3)] bg-[rgba(3,0,20,0.6)] backdrop-blur-md mr-[15px] px-[25px] py-[12px] rounded-full text-gray-200 shadow-lg">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.title}
                href={link.link}
                className="cursor-pointer px-3 py-1 rounded-full whitespace-nowrap hover:text-white hover:bg-[rgba(112,66,248,0.3)] transition duration-200"
                // className="cursor-pointer px-3 py-1 rounded-full hover:text-white hover:bg-[rgba(112,66,248,0.3)] transition duration-200"
              >
                {link.title}
              </Link>
            ))}

          </div>
        </div>

        {/* Social Icons (Web) */}
        <div className="hidden md:flex flex-row gap-5">
          {SOCIALS.map(({ link, name, icon: Icon }) => (
            <Link
              href={link}
              target="_blank"
              rel="noreferrer noopener"
              key={name}
            >
              <Icon className="h-6 w-6 text-white" />
            </Link>
          ))}
          
        </div>

        {/* Hamburger Menu */}
        <button
          className="md:hidden text-white focus:outline-none text-4xl"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="absolute top-[65px] left-0 w-full bg-[#030014] p-5 flex flex-col items-center text-gray-300 md:hidden">
          {/* Links */}
          <div className="flex flex-col items-center gap-4">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.title}
                href={link.link}
                className="cursor-pointer px-3 py-1 rounded-full hover:text-white hover:bg-[rgba(112,66,248,0.3)] transition duration-200"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.title}
              </Link>
            ))}
            
          </div>

          {/* Social Icons */}
          <div className="flex justify-center gap-6 mt-6">
            {SOCIALS.map(({ link, name, icon: Icon }) => (
              <Link
                href={link}
                target="_blank"
                rel="noreferrer noopener"
                key={name}
              >
                <Icon className="h-8 w-8 text-white" />
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};