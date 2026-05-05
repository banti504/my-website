import { Link } from "react-router-dom";
import { useUrgency } from "../context/UrgencyContext";
import { ShoppingCart, Menu, X, Zap } from "lucide-react";
import { useState } from "react";

export const Header = () => {
  const { timeLeft, formatTime, isExpired } = useUrgency();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 w-full glass-card border-b border-gray-800">
      {/* Problem / Solution Top Bar */}
      <div className="bg-red-500/20 border-b border-red-500/50 py-1.5 px-4 text-center text-white text-xs sm:text-sm font-medium">
        Facing any problem with payment or download? <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="text-red-400 hover:text-red-300 font-bold underline ml-1">Contact WhatsApp for a quick solution!</a>
      </div>

      {/* Top Urgency Bar */}
      {!isExpired && (
        <div className="bg-gradient-to-r from-[var(--color-neon-blue)] to-[var(--color-neon-purple)] py-2 text-center text-black font-bold text-sm tracking-wide">
          <span className="flex items-center justify-center gap-2">
            <Zap className="h-4 w-4" />
            ⚡ Limited Time Offer – Offer Ends In: {formatTime(timeLeft)}
          </span>
        </div>
      )}

      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2">
            <span className="text-2xl font-bold font-display tracking-tight text-white neon-text-blue">
              Digital
            </span>
            <span className="text-2xl font-bold font-display tracking-tight text-white neon-text-purple">
              Dukaan
            </span>
          </Link>

          <nav className="hidden md:flex gap-6 items-center">
            <Link to="/" className="text-gray-300 hover:text-white transition-colors">Home</Link>
            <Link to="/#categories" className="text-gray-300 hover:text-white transition-colors">Categories</Link>
            <Link to="/about" className="text-gray-300 hover:text-white transition-colors">About</Link>
            <Link to="/contact" className="text-gray-300 hover:text-white transition-colors">Contact</Link>
          </nav>

          <div className="flex items-center gap-4">
            <Link to="/checkout" className="flex items-center gap-2 text-gray-300 hover:text-white">
              <ShoppingCart className="h-5 w-5" />
            </Link>
            <button 
              className="md:hidden text-gray-300 hover:text-white"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="md:hidden glass-card absolute top-full left-0 w-full border-b border-gray-800">
          <div className="px-4 py-4 space-y-4 flex flex-col">
            <Link to="/" onClick={() => setIsMenuOpen(false)} className="text-gray-300 font-medium">Home</Link>
            <Link to="/#categories" onClick={() => setIsMenuOpen(false)} className="text-gray-300 font-medium">Categories</Link>
            <Link to="/about" onClick={() => setIsMenuOpen(false)} className="text-gray-300 font-medium">About</Link>
            <Link to="/contact" onClick={() => setIsMenuOpen(false)} className="text-gray-300 font-medium">Contact</Link>
          </div>
        </div>
      )}
    </header>
  );
};
