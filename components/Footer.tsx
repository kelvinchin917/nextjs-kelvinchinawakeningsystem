// components/Footer.tsx
export default function Footer() {
  return (
    <footer className="mt-8 border-t border-white/10 py-6 text-center text-sm text-neutral-400">
      © {new Date().getFullYear()} Kelvin · All rights reserved.
    </footer>
  );
}
