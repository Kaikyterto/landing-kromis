import logoKromis from "../assets/logo-kromis-transparente.png";
import { NAVIGATION_LINKS } from "../constants/navigations";

const Navbar = () => {
  return (
    <nav className="sticky top-0 z-50 w-full border-b border-zinc-800 bg-zinc-950 px-4 md:px-6">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between">
        <div className="flex items-center gap-2">
          <img src={logoKromis} alt="Kromis Logo" className="h-9 w-auto" />
          <span className="text-xl font-bold tracking-tight text-white">
            Kromis
          </span>
        </div>

        <div className="hidden items-center gap-6 md:flex">
          {NAVIGATION_LINKS.navbar.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-zinc-300 transition-colors hover:text-white"
            >
              {link.name}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <a
            href={NAVIGATION_LINKS.cta.primary.href}
            className="rounded-full bg-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow-md transition-colors hover:bg-indigo-500"
          >
            {NAVIGATION_LINKS.cta.primary.text}
          </a>

          <button className="flex h-10 w-10 items-center justify-center rounded-lg text-zinc-300 md:hidden hover:bg-zinc-800 hover:text-white">
            <svg
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
              />
            </svg>
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
