import "./globals.css";
import Link from "next/link";
import { AppProvider } from "../context/AppContext";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>

        {/* CONTEXT WRAPPER */}
        <AppProvider>

          {/* NAVBAR */}
          <nav className="p-4 bg-slate-800 text-white shadow-md flex justify-between items-center">

            <div className="flex gap-6">
              <Link href="/" className="hover:text-blue-400 font-semibold">Home</Link>
              <Link href="/about" className="hover:text-blue-400 font-semibold">About</Link>
              <Link href="/profile" className="hover:text-blue-400 font-semibold">Profile</Link>
              <Link href="/services" className="hover:text-blue-400 font-semibold">Services</Link>
              <Link href="/products" className="hover:text-blue-400 font-semibold">Products</Link>
            </div>

            <div className="flex gap-4">
              <Link href="/login" className="bg-blue-500 hover:bg-blue-600 px-4 py-2 rounded">
                Login
              </Link>

              <Link href="/signup" className="bg-green-500 hover:bg-green-600 px-4 py-2 rounded">
                Signup
              </Link>
            </div>

          </nav>

          {/* PAGE CONTENT */}
          <main className="container mx-auto mt-8 px-4">
            {children}
          </main>

        </AppProvider>

      </body>
    </html>
  );
}