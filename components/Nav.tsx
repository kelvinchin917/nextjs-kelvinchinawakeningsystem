// components/Nav.tsx
import Link from "next/link";

export default function Nav() {
  return (
    <header className="border-b border-white/10">
      <nav className="mx-auto flex max-w-5xl items-center gap-4 px-4 py-3">
        <Link href="/" className="font-semibold">
          Kelvin
        </Link>
        <div className="ml-auto flex items-center gap-3 text-sm">
          <Link href="/(marketing)">Marketing</Link>
          <Link href="/dashboard">Dashboard</Link>
        </div>
      </nav>
    </header>
  );
}
