import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const isActivePath = (path: string) => {
    return location.pathname === path || location.pathname.startsWith(path + '/');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/90 backdrop-blur-md border-b border-[#1f2937]">
      <div className="container mx-auto px-4 py-4">
        <div className="flex justify-between items-center">
          <Link to="/" className="text-[#34d399] font-bold text-2xl tracking-widest">
            HZX
          </Link>
          
          {/* Desktop Navigation */}
          <div className="hidden md:flex space-x-8">
            <NavLink to="/" isActive={isActivePath('/')}>首页</NavLink>
            <NavLink to="/skills" isActive={isActivePath('/skills')}>技能</NavLink>
            <NavLink to="/projects" isActive={isActivePath('/projects')}>项目</NavLink>
            <NavLink to="/tools" isActive={isActivePath('/tools')}>工具</NavLink>
            <NavLink to="/about" isActive={isActivePath('/about')}>关于</NavLink>
          </div>
          
          {/* Mobile Navigation */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-[#34d399] focus:outline-none"
            >
              <div className="w-6 h-0.5 bg-[#34d399] mb-1.5"></div>
              <div className="w-6 h-0.5 bg-[#34d399] mb-1.5"></div>
              <div className="w-6 h-0.5 bg-[#34d399]"></div>
            </button>
          </div>
        </div>
        
        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden mt-4 py-4 border-t border-[#1f2937]">
            <div className="flex flex-col space-y-4">
              <MobileNavLink to="/" onClick={() => setIsMenuOpen(false)} isActive={isActivePath('/')}>首页</MobileNavLink>
              <MobileNavLink to="/skills" onClick={() => setIsMenuOpen(false)} isActive={isActivePath('/skills')}>技能</MobileNavLink>
              <MobileNavLink to="/projects" onClick={() => setIsMenuOpen(false)} isActive={isActivePath('/projects')}>项目</MobileNavLink>
              <MobileNavLink to="/tools" onClick={() => setIsMenuOpen(false)} isActive={isActivePath('/tools')}>工具</MobileNavLink>
              <MobileNavLink to="/about" onClick={() => setIsMenuOpen(false)} isActive={isActivePath('/about')}>关于</MobileNavLink>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

const NavLink: React.FC<{ to: string; children: React.ReactNode; isActive: boolean }> = ({ to, children, isActive }) => {
  return (
    <Link 
      to={to}
      className={`text-sm font-medium transition-colors duration-300 relative group ${isActive ? 'text-[#34d399]' : 'text-gray-400 hover:text-[#34d399]'}`}
    >
      {children}
      <span className={`absolute bottom-[-8px] left-0 h-0.5 bg-[#34d399] transition-all duration-300 rounded-full ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
    </Link>
  );
};

const MobileNavLink: React.FC<{ to: string; children: React.ReactNode; onClick: () => void; isActive: boolean }> = ({ to, children, onClick, isActive }) => {
  return (
    <Link 
      to={to}
      onClick={onClick}
      className={`text-sm font-medium transition-colors duration-300 ${isActive ? 'text-[#34d399]' : 'text-gray-400 hover:text-[#34d399]'}`}
    >
      {children}
    </Link>
  );
};

export default Navbar;