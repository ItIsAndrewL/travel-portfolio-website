import Link from "next/link";
import { socialLinks } from "@/data/navigation";

export function Footer() {
  return (
    <footer className="passport-gradient px-6 py-8">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <p className="font-mono uppercase tracking-widest text-on-primary text-sm">
            Andrew Lockard
          </p>
          <p className="font-mono text-on-primary/60 text-xs mt-1">
            &copy; 2024 Andrew Lockard &mdash; Built with Precision
          </p>
        </div>

        <div className="flex items-center gap-6">
          {socialLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-on-primary/70 text-sm hover:text-on-primary transition-colors"
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </footer>
  );
}
