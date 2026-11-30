import Image from "next/image";
import Link from "next/link"; // 1. Import Link from Next.js

export default function Header() {
  return (
    <header className="flex items-center justify-between px-10 py-4 bg-white shadow">

      {/* LOGO */}
      <div className="flex items-center gap-3">
        <Link href="/">
          <Image
            src="/viefarma.png"
            alt="ViaFarma Logo"
            width={60}
            height={60}
          />
        </Link>
      </div>

      {/* NAVBAR */}
      <nav>
        <div className="flex gap-6 text-black font-medium">
          
          {/* 2. Use Link instead of <a> */}
          <Link href="/" className="hover:text-green-700 transition-colors">
            Home
          </Link>

          <Link href="/contact" className="hover:text-green-700 transition-colors">
            Contact
          </Link>

          {/* 3. Point to the actual route! */}
          <Link href="/privacypolicy" className="hover:text-green-700 transition-colors">
            Privacy Policy
          </Link>

        </div>
      </nav>

    </header>
  );
}