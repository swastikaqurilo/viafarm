"use client";
import { usePathname } from "next/navigation";
import type { MouseEvent } from "react"; // 👈 added
import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
} from "react-icons/fa";
import Image from "next/image";
import Link from "next/link";

export default function Footer() {
  const pathname = usePathname();

  const handleHowItWorks = (e: MouseEvent<HTMLAnchorElement>) => {
    if (pathname === "/") {
      e.preventDefault();
      document
        .getElementById("how-it-works")
        ?.scrollIntoView({ behavior: "smooth" });
    }
  }
  return (
    <footer className="bg-[#004b1f] text-white px-12 py-16">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16">
        
        {/* LOGO SECTION */}
        <div>
          <div className="w-28 h-28 bg-white flex items-center justify-center">
            <Image
              src="/viefarma.png"
              alt="Logo"
              width={80}
              height={80}
            />
          </div>
          <p className="mt-6 text-md leading-9 tracking-widest max-w-[260px]">
            Connecting local vendors with everyday customer
          </p>
        </div>

        {/* QUICK LINKS */}
        <div>
          <h3 className="text-2xl font-bold uppercase">Quick Links</h3>
          <ul className="mt-8 space-y-4 text-md">
            <li className="hover:text-[#9ad35d] cursor-pointer transition-colors">
              <Link href="/">Home</Link>
            </li>
            <li className="hover:text-[#9ad35d] cursor-pointer transition-colors">
              <Link href="/about">About</Link>
            </li>
            <li className="hover:text-[#9ad35d] cursor-pointer transition-colors">
              <Link href="/#how-it-works" onClick={handleHowItWorks}>
                How it works
              </Link>
            </li>
            <li className="hover:text-[#9ad35d] cursor-pointer transition-colors">
              <Link href="/contact">Contact</Link>
            </li>
          </ul>
        </div>

        {/* LEGAL */}
        <div>
          <h3 className="text-2xl font-bold uppercase">Legal</h3>
          <ul className="mt-8 space-y-4 text-md">
            <li className="hover:text-[#9ad35d] cursor-pointer transition-colors">
              <Link href="/privacypolicy">Privacy Policy</Link>
            </li>
            <li className="hover:text-[#9ad35d] cursor-pointer transition-colors">
              <Link href="/terms">Terms & Condition</Link>
            </li>
            {/* <li className="hover:text-[#9ad35d] cursor-pointer transition-colors">
              <Link href="/refund-policy">Refund Policy</Link>
            </li>
            <li className="hover:text-[#9ad35d] cursor-pointer transition-colors">
              <Link href="/cookie-policy">Cookie Policy</Link>
            </li> */}
            <li className="hover:text-[#9ad35d] cursor-pointer transition-colors">
              {/* 2. Linked to the section on your page OR a new page */}
              <Link href="/deleteAccount">Delete My Account</Link>
            </li>
          </ul>
        </div>

        {/* CONTACT */}
        <div>
          <h3 className="text-2xl font-bold uppercase">Contact</h3>
          <div className="mt-8 space-y-4 text-md">
            <a
            href="mailto:viafarmcare@gmail.com"
            className="hover:text-[#9ad35d] transition-colors"
          >
            viafarmcare@gmail.com
          </a>
            <p>+91 9895776556</p>
          </div>

          {/* SOCIAL ICONS */}
          <div className="flex items-center gap-5 mt-8">
            <Link href="https://facebook.com" target="_blank" className="w-14 h-14 rounded-full border-2 border-white flex items-center justify-center cursor-pointer hover:bg-white hover:text-[#004b1f] transition">
              <FaFacebookF size={22} />
            </Link>
            <Link href="https://instagram.com" target="_blank" className="w-14 h-14 rounded-full border-2 border-white flex items-center justify-center cursor-pointer hover:bg-white hover:text-[#004b1f] transition">
              <FaInstagram size={22} />
            </Link>
            <Link href="https://linkedin.com" target="_blank" className="w-14 h-14 rounded-full border-2 border-white flex items-center justify-center cursor-pointer hover:bg-white hover:text-[#004b1f] transition">
              <FaLinkedinIn size={22} />
            </Link>
          </div>
        </div>

      </div>
    </footer>
  );
}