import { Link, NavLink } from "react-router-dom";
import ThemeButton from "./ThemeButton";

const Navbar = () => {
  const linkClass = ({ isActive }) =>
    `rounded-xl px-4 py-2 text-sm font-semibold transition ${
      isActive
        ? "bg-indigo-500 text-white shadow-lg shadow-indigo-950/20"
        : "text-slate-600 hover:bg-slate-100 hover:text-slate-950 group-data-[theme=dark]:text-slate-300 group-data-[theme=dark]:hover:bg-white/10 group-data-[theme=dark]:hover:text-white"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/85 text-slate-900 backdrop-blur-xl group-data-[theme=dark]:border-white/10 group-data-[theme=dark]:bg-slate-950/85 group-data-[theme=dark]:text-white">
      <nav className="mx-auto flex min-h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          className="text-xl font-bold tracking-tight text-slate-950 group-data-[theme=dark]:text-white"
        >
          Media<span className="text-indigo-400">Search</span>
        </Link>
        <div className="flex items-center gap-1">
          <NavLink className={linkClass} to="/">
            Search
          </NavLink>
          <NavLink className={linkClass} to="/collection">
            Collection
          </NavLink>
          <ThemeButton />
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
