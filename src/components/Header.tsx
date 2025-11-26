import { Sparkles } from 'lucide-react';
import { useState, useEffect } from 'react';

interface HeaderProps {
  onBookClick: () => void;
}

export default function Header({ onBookClick }: HeaderProps) {
  const [isVisible, setIsVisible] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);

  useEffect(() => {
    const controlNavbar = () => {
      if (typeof window !== 'undefined') {
        if (window.scrollY > lastScrollY && window.scrollY > 100) {
          // if scroll down and past 100px hide the navbar
          setIsVisible(false);
        } else {
          // if scroll up show the navbar
          setIsVisible(true);
        }

        // remember current page location to use in the next move
        setLastScrollY(window.scrollY);
      }
    };

    window.addEventListener('scroll', controlNavbar);

    // cleanup function
    return () => {
      window.removeEventListener('scroll', controlNavbar);
    };
  }, [lastScrollY]);

  return (
    <header
      className={`sticky top-0 z-50 bg-[#4A7C59] shadow-md transition-transform duration-300 ${isVisible ? 'translate-y-0' : '-translate-y-full'
        }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-8 h-8 text-white" />
            <span className="text-2xl font-bold text-white">Lumina Dental</span>
          </div>

          <nav className="hidden md:flex items-center space-x-8">
            <a href="#services" className="text-white/90 hover:text-white transition-colors">
              Services
            </a>
            <a href="#team" className="text-white/90 hover:text-white transition-colors">
              Dr. Team
            </a>
            <a href="#insurance" className="text-white/90 hover:text-white transition-colors">
              Insurance
            </a>
            <a href="#reviews" className="text-white/90 hover:text-white transition-colors">
              Reviews
            </a>
          </nav>

          <div className="flex items-center space-x-4">
            <a
              href="tel:5551234567"
              className="text-[#FF6B6B] font-semibold hover:text-[#ff8585] transition-colors animate-pulse bg-white/10 px-3 py-1 rounded-full"
            >
              Emergency? (555) 123-4567
            </a>
            <button
              onClick={onBookClick}
              className="bg-white text-[#4A7C59] px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg"
            >
              Book Online
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
