import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';
import { ABOUT_LINKS, EXPRESSION_LINKS } from '../../constants/navigation';
import type { NavLinkItem } from '../../constants/navigation';


const Header: React.FC = () => {
  // Track which dropdown is currently active
  const [activeMenu, setActiveMenu] = useState<'about' | 'expressions' | null>(null);

  const toggleMenu = (menu: 'about' | 'expressions') => {
    setActiveMenu(activeMenu === menu ? null : menu);
  };

  const renderDropdown = (items: NavLinkItem[]) => (
    <div className="absolute top-full left-0 mt-2 w-64 bg-white shadow-2xl border border-gray-100 py-3 rounded-lg z-[100] animate-in fade-in slide-in-from-top-2 duration-200">
      {items.map((item) => (
        <Link
          key={item.label}
          to={item.hasContent ? item.href : "#"}
          onClick={() => !item.hasContent && alert("Content coming soon!")}
          className={`block px-5 py-3 text-[12px] uppercase tracking-wide transition-colors ${
            item.hasContent 
              ? "text-gray-600 hover:bg-gray-50 hover:text-[#1A2238]" 
              : "text-gray-300 cursor-not-allowed"
          }`}
        >
          {item.label}
          {!item.hasContent && <span className="ml-2 text-[8px] italic text-blue-500">(Soon)</span>}
        </Link>
      ))}
    </div>
  );

  return (
    <header className="bg-white border-b border-gray-100 py-5 px-8 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-xl font-black italic tracking-tighter text-[#1A2238]">
          THE GOD CHASERS
        </Link>

        {/* Navigation */}
        <nav className="hidden lg:flex items-center space-x-10 text-[11px] font-bold uppercase tracking-widest">
          <Link to="/" className="hover:text-blue-600 transition">Home</Link>

          {/* About Dropdown */}
          <div className="relative">
            <button 
              onClick={() => toggleMenu('about')}
              className="flex items-center gap-1 hover:text-blue-600 transition uppercase"
            >
              About {activeMenu === 'about' ? <FiChevronUp /> : <FiChevronDown />}
            </button>
            {activeMenu === 'about' && renderDropdown(ABOUT_LINKS)}
          </div>

          {/* Expressions Dropdown */}
          <div className="relative">
            <button 
              onClick={() => toggleMenu('expressions')}
              className="flex items-center gap-1 hover:text-blue-600 transition uppercase"
            >
              Expressions {activeMenu === 'expressions' ? <FiChevronUp /> : <FiChevronDown />}
            </button>
            {activeMenu === 'expressions' && renderDropdown(EXPRESSION_LINKS)}
          </div>

          <Link to="/contact" className="hover:text-blue-600 transition">Contact</Link>
          <Link to="/partner" className="hover:text-blue-600 transition">Become a Partner</Link>
        </nav>

        {/* CTA */}
        <button className="bg-[#1A2238] text-white px-6 py-3 text-[10px] font-bold uppercase tracking-widest hover:bg-black transition">
          Join Movement
        </button>
      </div>

      {/* Global Click-Away Listener */}
      {activeMenu && (
        <div 
          className="fixed inset-0 z-40 bg-black/5" 
          onClick={() => setActiveMenu(null)} 
        />
      )}
    </header>
  );
};

export default Header;