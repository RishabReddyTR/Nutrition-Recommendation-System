import { Link, NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-emerald-100 text-foreground">
      <SiteHeader />
      <main className="container py-8 lg:py-12">{children}</main>
      <SiteFooter />
    </div>
  );
}

function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur supports-[backdrop-filter]:bg-background/70 border-b border-border">
      <div className="container h-16 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <LeafIcon className="h-6 w-6 text-primary" />
          <span className="font-extrabold tracking-tight">
            Nutrition Recommendation System
          </span>
        </Link>
        <nav className="hidden md:flex items-center gap-6 text-sm">
          <HeaderLink to="/">Home</HeaderLink>
          <HeaderLink to="/analyze">Analyze</HeaderLink>
        </nav>
        <Link
          to="/analyze"
          className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-primary-foreground shadow-sm hover:brightness-110 focus:outline-none focus:ring-2 focus:ring-ring"
        >
          Get Started
        </Link>
      </div>
    </header>
  );
}

function HeaderLink({
  to,
  children,
}: {
  to: string;
  children: React.ReactNode;
}) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        cn(
          "transition-colors hover:text-foreground/90 text-foreground/70",
          isActive && "text-foreground font-medium",
        )
      }
    >
      {children}
    </NavLink>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-border mt-16">
      <div className="container py-8 text-sm text-muted-foreground flex flex-col md:flex-row gap-4 md:items-center md:justify-between">
        <p>
          © {new Date().getFullYear()} Nutrition Recommendation System. MIT
          License.
        </p>
        <div className="flex gap-6">
          <a className="hover:text-foreground" href="#privacy">
            Privacy
          </a>
          <a className="hover:text-foreground" href="#security">
            Security
          </a>
          <a className="hover:text-foreground" href="#contact">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}

function LeafIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <path
        d="M4 13c0 4 3 7 7 7s9-4 9-11c0-3-2-6-5-6-7 0-11 6-11 10z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M11 20C11 13 14 7 19 3"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default Layout;
