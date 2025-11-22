import React from 'react';
import { NAV_ITEMS } from '../constants';
import { Section } from '../types';
import { Menu, X } from 'lucide-react';

interface HeaderProps {
  activeSection: Section;
  onNavigate: (section: Section) => void;
}

export const Header: React.FC<HeaderProps> = ({ activeSection, onNavigate }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);

  return (
    <header className="sticky top-0 z-50 bg-scholar-900 text-white shadow-md border-b border-scholar-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* Logo / Title */}
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate(Section.INTRO)}>
            <img 
              src="https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/1ac05fb8-e508-4c03-b550-d2b907caadbd_rw_600.png?h=7572d326e4292f32557ac73606fd0ece" 
              alt="LTS Logo" 
              className="w-10 h-10 rounded bg-white p-0.5 mr-3 object-contain"
            />
            <div>
              <h1 className="text-lg font-serif font-bold leading-tight text-royal-500">LTS</h1>
              <p className="text-xs text-slate-400 uppercase tracking-wider">Estudio Bíblico</p>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-1">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id as Section)}
                className={`flex items-center px-3 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  activeSection === item.id 
                    ? 'bg-scholar-800 text-royal-500 ring-1 ring-royal-500/50' 
                    : 'text-slate-300 hover:bg-scholar-800 hover:text-white'
                }`}
              >
                <span className="mr-2 opacity-70">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button 
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-md text-slate-400 hover:text-white hover:bg-scholar-800 focus:outline-none"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-scholar-800 border-t border-scholar-700">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id as Section);
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center w-full px-3 py-3 rounded-md text-base font-medium ${
                  activeSection === item.id 
                    ? 'bg-scholar-900 text-royal-500' 
                    : 'text-slate-300 hover:bg-scholar-700 hover:text-white'
                }`}
              >
                <span className="mr-3">{item.icon}</span>
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};