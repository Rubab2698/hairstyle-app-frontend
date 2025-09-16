import { FaFacebookF, FaInstagram, FaTwitter } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-lightBrown text-black py-10 px-4">
      <div className="max-w-6xl mx-auto flex flex-col items-center space-y-6">
        
        {/* Logo */}
        <div className="flex items-center gap-4">
          <img src="/src/assets/logo.png" alt="Hairstylist Logo" className="h-16 w-auto" />
        </div>

        {/* Description */}
        <p className="text-center max-w-2xl">
          Est tortor egestas sed feugiat elementum. Viverra nulla amet a ultrices massa dui. Tortor est purus morbi vitae arcu suspendisse amet.
        </p>

        {/* Social Icons */}
        <div className="flex gap-6 text-xl text-[rgba(107,6,6,1)]">
          <a href="#" aria-label="Facebook" className="hover:text-gray-800 transition">
            <FaFacebookF />
          </a>
          <a href="#" aria-label="Instagram" className="hover:text-gray-800 transition">
            <FaInstagram />
          </a>
          <a href="#" aria-label="Twitter" className="hover:text-gray-800 transition">
            <FaTwitter />
          </a>
          
        </div>

        {/* Footer Bottom */}
        <p className="text-center text-sm mt-4">
          © 2025 Hairstylist App. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
