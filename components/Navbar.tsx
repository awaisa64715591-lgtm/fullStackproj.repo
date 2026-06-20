import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="p-4 bg-slate-800 text-white flex gap-6">

      <Link href="/" className="hover:text-blue-400">
        Home
      </Link>

      <Link href="/about" className="hover:text-blue-400">
        About
      </Link>

      <Link href="/services" className="hover:text-blue-400">
        Services
      </Link>

      <Link href="/products" className="hover:text-blue-400">
        Products
      </Link>

    </nav>
  );
}