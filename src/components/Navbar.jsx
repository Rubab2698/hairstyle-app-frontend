import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { isAuthenticated, logout } = useAuth();

  return (
    <nav className="bg-white shadow px-6 py-3 flex items-center justify-between">
      {/* Left side: Logo + Brand */}
      <div className="flex items-center gap-2">
        <img src="/src/assets/logo.png" alt="logo" className="h-10 w-10" />
        <Link to="/" className="text-[20px] font-bold text-[rgba(107,6,6,1)]">
          Hairstylist
        </Link>
      </div>

      {/* Center menu */}
      <div className="flex-1 flex justify-center gap-6">
        {!isAuthenticated ? (
          <>
            <Link to="/" className="hover:text-[rgba(107,6,6,1)]">Home</Link>
            <Link to="/about" className="hover:text-[rgba(107,6,6,1)]">About</Link>
            <Link to="/services" className="hover:text-[rgba(107,6,6,1)]">Services</Link>
            <Link to="/contact" className="hover:text-[rgba(107,6,6,1)]">Contact</Link>
          </>
        ) : (
          <>
            <Link to="/dashboard" className="hover:text-[rgba(107,6,6,1)]">Dashboard</Link>
            <Link to="/workshops" className="hover:text-[rgba(107,6,6,1)]">Workshops</Link>
            <Link to="/tutorials" className="hover:text-[rgba(107,6,6,1)]">Tutorials</Link>
            <Link to="/premium-pics" className="hover:text-[rgba(107,6,6,1)]">Premium Pics</Link>
            <Link to="/community" className="hover:text-[rgba(107,6,6,1)]">Community</Link>
            <Link to="/ask-stylist-ai" className="hover:text-[rgba(107,6,6,1)]">Ask Stylist AI</Link>
            <Link to="/profile" className="hover:text-[rgba(107,6,6,1)]">Profile</Link>
          </>
        )}
      </div>

      {/* Right side */}
      <div className="flex items-center gap-4">
        {!isAuthenticated ? (
          <>
            <Link to="/login" className="text-[rgba(107,6,6,1)] font-semibold">Login</Link>
            <Link to="/sign-up" className="text-[rgba(107,6,6,1)] font-semibold">SignUp</Link>
          </>
        ) : (
          <button onClick={logout} className="text-red-600 font-semibold">Logout</button>
        )}
      </div>
    </nav>
  );
}
