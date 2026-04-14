import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black border-b-2 border-[#00FF00]">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-[#00FF00] font-bold text-2xl font-pixel">
            hzx
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-6">
            <NavLink to="/">首页</NavLink>
            <NavLink to="/projects/1">项目</NavLink>
            <NavLink to="/tools">工具</NavLink>
            <NavLink to="/about">关于</NavLink>
          </div>
          
          {/* Mobile Navigation */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-[#00FF00] focus:outline-none"
            >
              <div className="w-6 h-0.5 bg-[#00FF00] mb-1.5"></div>
              <div className="w-6 h-0.5 bg-[#00FF00] mb-1.5"></div>
              <div className="w-6 h-0.5 bg-[#00FF00]"></div>
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 py-4 border-t-2 border-[#00FF00]">
            <div className="flex flex-col space-y-4">
              <MobileNavLink to="/" onClick={() => setIsMenuOpen(false)}>首页</MobileNavLink>
              <MobileNavLink to="/projects/1" onClick={() => setIsMenuOpen(false)}>项目</MobileNavLink>
              <MobileNavLink to="/tools" onClick={() => setIsMenuOpen(false)}>工具</MobileNavLink>
              <MobileNavLink to="/about" onClick={() => setIsMenuOpen(false)}>关于</MobileNavLink>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

const NavLink: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => {
  return (
    <Link 
      to={to}
      className="text-[#00FF00] hover:text-[#00FFFF] font-pixel text-sm transition-colors duration-300 relative group"
    >
      {children}
      <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-[#00FF00] group-hover:w-full transition-all duration-300"></span>
    </Link>
  );
};

const MobileNavLink: React.FC<{ to: string; children: React.ReactNode; onClick: () => void }> = ({ to, children, onClick }) => {
  return (
    <Link 
      to={to}
      onClick={onClick}
      className="text-[#00FF00] hover:text-[#00FFFF] font-pixel text-sm transition-colors duration-300"
    >
      {children}
    </Link>
  );
};

export default Navbar;