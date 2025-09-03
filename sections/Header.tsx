import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      setIsScrolled(scrollTop > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header 
      className={`fixed top-4 left-1/2 transform -translate-x-1/2 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-header-solid backdrop-blur-md border border-white border-opacity-20 rounded-full w-[85%] max-w-6xl' 
          : 'bg-header-transparent w-[85%] max-w-6xl'
      }`}
    >
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <img 
              src="/kimovil-logo.png"
              alt="KIMOVIL" 
              className="h-8 lg:h-10 w-auto"
            />
          </div>

          {/* Navigation - Desktop */}
          <nav className="hidden md:flex text-purple-900 items-center space-x-8">
            <a
              href="#erp"
              className="text-white hover:text-[hsl(267,84%,90%)] transition-colors duration-200 font-medium"
            >
              ERP
            </a>
            <a
              href="#vistorias"
              className="text-white hover:text-[hsl(267,84%,90%)] transition-colors duration-200 font-medium"
            >
              Vistorias
            </a>
            <a
              href="#about"
              className="text-white hover:text-[hsl(267,84%,90%)] transition-colors duration-200 font-medium"
            >
              About us
            </a>
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center text-white space-x-4">
            <Button 
              variant="ghost" 
              className="hidden lg:inline-flex text-header-text rounded-full hover:text-white hover:bg-white/10"
            >
              Fazer Login
            </Button>
            <Button 
              className="bg-purple-600 hover:bg-purple-700 rounded-full text-white font-medium px-6"
            >
              Comece Agora
            </Button>
          </div>

          {/* Mobile menu button */}
          <button className="md:hidden p-2 text-header-text hover:text-white hover:bg-white/10 rounded-md focus:outline-none focus:ring-2 focus:ring-inset focus:ring-white">
            <svg 
              className="w-6 h-6" 
              fill="none" 
              stroke="currentColor" 
              viewBox="0 0 24 24"
            >
              <path 
                strokeLinecap="round" 
                strokeLinejoin="round" 
                strokeWidth={2} 
                d="M4 6h16M4 12h16M4 18h16" 
              />
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;