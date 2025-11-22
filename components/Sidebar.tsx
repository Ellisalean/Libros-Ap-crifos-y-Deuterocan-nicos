import React, { useState } from 'react';
import { NAV_ITEMS } from '../constants';
import { Section } from '../types';

interface SidebarProps {
  activeSection: Section;
  onNavigate: (section: Section) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeSection, onNavigate }) => {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <aside 
      className={`fixed left-0 top-0 h-full bg-scholar-900 text-white shadow-2xl transition-all duration-300 z-50 flex flex-col ${isHovered ? 'w-64' : 'w-20'}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Logo Area */}
      <div className="h-20 flex items-center justify-center border-b border-scholar-800 bg-scholar-950 px-4 transition-all duration-300">
        <img 
          src="https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/1ac05fb8-e508-4c03-b550-d2b907caadbd_rw_600.png?h=7572d326e4292f32557ac73606fd0ece"
          alt="LTS Logo"
          className="w-12 h-12 rounded-lg object-contain shrink-0 bg-white p-1"
        />
        <div className={`ml-3 overflow-hidden transition-all duration-300 whitespace-nowrap ${isHovered ? 'w-auto opacity-100' : 'w-0 opacity-0'}`}>
          <h1 className="font-serif font-bold text-xl tracking-wide text-royal-500">LTS</h1>
          <p className="text-xs text-slate-400 uppercase tracking-wider">Estudio Bíblico</p>
        </div>
      </div>

      {/* Navigation Items */}
      <nav className="flex-1 py-6 space-y-2 overflow-y-auto overflow-x-hidden scrollbar-hide">
        {NAV_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id as Section)}
              className={`w-full flex items-center px-6 py-4 transition-all duration-200 relative group ${
                isActive 
                  ? 'bg-scholar-800 text-royal-500 border-r-4 border-royal-500' 
                  : 'text-slate-400 hover:bg-scholar-800 hover:text-white'
              }`}
            >
              <span className="shrink-0 relative z-10">
                {item.icon}
              </span>
              
              <span className={`ml-4 font-medium whitespace-nowrap transition-all duration-300 ${isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'}`}>
                {item.label}
              </span>

              {/* Tooltip for collapsed mode */}
              {!isHovered && (
                <div className="absolute left-full top-1/2 -translate-y-1/2 ml-2 px-2 py-1 bg-royal-600 text-white text-xs rounded opacity-0 group-hover:opacity-100 pointer-events-none whitespace-nowrap z-50 shadow-lg">
                  {item.label}
                </div>
              )}
            </button>
          );
        })}
      </nav>

      {/* Footer User Info (Fake) */}
      <div className="p-4 border-t border-scholar-800 bg-scholar-950">
        <div className="flex items-center">
          <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center shrink-0 text-xs">
             ST
          </div>
          <div className={`ml-3 overflow-hidden transition-all duration-300 ${isHovered ? 'w-auto opacity-100' : 'w-0 opacity-0'}`}>
            <p className="text-sm font-bold text-slate-200">Estudiante</p>
            <p className="text-xs text-slate-500">Progreso: 0%</p>
          </div>
        </div>
      </div>
    </aside>
  );
};