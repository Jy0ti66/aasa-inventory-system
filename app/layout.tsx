import "./globals.css";
import Link from "next/link";

export const metadata = {
  title: "AASA Inventory System",
  description: "Inventory and quotation management system",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <nav className="bg-black text-white p-4 flex gap-6">
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
          <Link href="/orders">Orders</Link>
          <Link href="/admin">Admin</Link>
          <Link href="/login">Login</Link>
        </nav>

        {children}
      </body>
    </html>
  );
}