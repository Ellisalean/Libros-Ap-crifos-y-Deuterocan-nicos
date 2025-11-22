import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { TopicViewer } from './components/TopicViewer';
import { BookGrid } from './components/BookGrid';
import { Section, TimelineEvent } from './types';
import { SECTION_CONTENT, BOOKS_DATA, TIMELINE_EVENTS } from './constants';
import { X, ZoomIn } from 'lucide-react';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<Section>(Section.INTRO);
  const [selectedHistoryEvent, setSelectedHistoryEvent] = useState<TimelineEvent | null>(null);

  const handleNavigate = (section: Section) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setActiveSection(section);
  };

  // Special render for History to use the timeline + a simpler layout
  const renderHistory = () => (
    <div className="max-w-4xl mx-auto animate-[fadeIn_0.5s_ease-out] pt-8">
      <div className="text-center mb-12">
        <h2 className="text-4xl font-serif font-bold text-scholar-900 mb-2">Línea de Tiempo</h2>
        <p className="text-slate-500">Evolución de la aceptación de los libros. Haz click para ver detalles.</p>
      </div>
      
      <div className="relative pl-8 sm:pl-0">
        <div className="absolute left-8 sm:left-1/2 h-full w-0.5 bg-slate-200 transform -translate-x-1/2"></div>
        
        {TIMELINE_EVENTS.map((event, index) => (
          <div key={index} className={`relative mb-12 flex flex-col sm:flex-row ${index % 2 === 0 ? 'sm:flex-row-reverse' : ''} items-center sm:items-start`}>
            
            {/* Center Dot */}
            <div className="absolute left-8 sm:left-1/2 w-5 h-5 bg-royal-500 rounded-full border-4 border-white shadow-md transform -translate-x-1/2 mt-1.5 z-10"></div>
            
            {/* Content Card */}
            <div className="ml-16 sm:ml-0 sm:w-1/2 sm:px-8 w-full">
               <div 
                  onClick={() => setSelectedHistoryEvent(event)}
                  className={`bg-white p-6 rounded-xl shadow-sm hover:shadow-xl border border-slate-100 transition-all hover:border-royal-200 group cursor-pointer transform hover:-translate-y-1 ${index % 2 === 0 ? 'sm:text-left' : 'sm:text-right'}`}
               >
                 <span className="inline-block px-3 py-1 bg-scholar-100 text-scholar-800 text-xs font-bold rounded mb-2 group-hover:bg-scholar-900 group-hover:text-white transition-colors">
                   {event.year}
                 </span>
                 <h3 className="text-xl font-bold text-scholar-900 mb-2">{event.title}</h3>
                 <p className="text-slate-600 text-sm leading-relaxed mb-3">{event.description}</p>
                 
                 <div className={`text-royal-600 text-xs font-bold uppercase tracking-wider flex items-center mt-2 ${index % 2 === 0 ? 'justify-start' : 'justify-end'}`}>
                    <span className="group-hover:underline">Expandir Información</span>
                    <ZoomIn size={14} className="ml-1" />
                 </div>
               </div>
            </div>
          </div>
        ))}
      </div>

      {/* History Modal */}
      {selectedHistoryEvent && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-scholar-900/80 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto relative animate-[fadeIn_0.2s_ease-out] flex flex-col">
            <button 
              onClick={() => setSelectedHistoryEvent(null)}
              className="absolute top-4 right-4 p-2 bg-white/80 backdrop-blur rounded-full hover:bg-red-100 hover:text-red-600 transition-colors z-10 shadow-sm"
            >
              <X size={20} />
            </button>
            
            {/* Image Header */}
            <div className="h-48 sm:h-64 w-full relative">
              <img 
                src={selectedHistoryEvent.imageUrl} 
                alt={selectedHistoryEvent.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-scholar-900 to-transparent opacity-60"></div>
              <div className="absolute bottom-0 left-0 p-6 w-full">
                 <span className="bg-royal-500 text-white px-2 py-1 rounded text-xs font-bold mb-2 inline-block">
                   {selectedHistoryEvent.year}
                 </span>
                 <h2 className="text-3xl font-serif font-bold text-white shadow-sm">
                   {selectedHistoryEvent.title}
                 </h2>
              </div>
            </div>
            
            <div className="p-8">
              <h4 className="font-bold text-scholar-900 mb-2 text-lg">Contexto Histórico</h4>
              <p className="text-slate-700 mb-6 leading-relaxed text-lg border-l-4 border-royal-200 pl-4">
                {selectedHistoryEvent.description}
              </p>
              
              <h4 className="font-bold text-scholar-900 mb-3 text-lg">Detalles Profundos</h4>
              <p className="text-slate-600 leading-relaxed whitespace-pre-line">
                {selectedHistoryEvent.details}
              </p>

              <div className="mt-8 pt-6 border-t border-slate-100">
                 <button 
                  onClick={() => setSelectedHistoryEvent(null)}
                  className="w-full py-3 bg-scholar-900 text-white rounded-lg font-medium hover:bg-scholar-800 transition-colors"
                >
                  Cerrar
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );

  // Special render for Books Grid (Dashboard style)
  const renderBooks = () => (
    <div className="animate-[fadeIn_0.5s_ease-out] pt-6">
      <div className="flex flex-col md:flex-row justify-between items-end mb-8 border-b border-slate-200 pb-4">
        <div>
          <h2 className="text-3xl font-serif font-bold text-scholar-900">Biblioteca</h2>
          <p className="text-slate-500 mt-1">Colección de textos Deuterocanónicos y Apócrifos</p>
        </div>
      </div>
      <BookGrid books={BOOKS_DATA} />
    </div>
  );

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 flex">
      {/* Left Sidebar */}
      <Sidebar activeSection={activeSection} onNavigate={handleNavigate} />
      
      {/* Main Content Area - Padded left to account for collapsed sidebar (w-20 = 5rem) */}
      <main className="flex-1 ml-20 transition-all duration-300 flex flex-col">
        
        {/* HERO HEADER */}
        <div className="relative h-64 w-full bg-scholar-900 overflow-hidden">
          {/* Background Image */}
          <img 
            src="https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/c200b2b7-948d-4898-9d74-ed12098ccfcc_rw_1920.jpg?h=99835cb5ff6cff1847cfe50cb5380e67" 
            alt="Biblical Library Header" 
            className="w-full h-full object-cover opacity-40"
          />
          
          {/* Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-scholar-950 via-scholar-900/80 to-transparent"></div>

          {/* Content Text */}
          <div className="absolute inset-0 flex flex-col justify-center px-8 sm:px-12 max-w-4xl">
            <span className="text-royal-500 font-bold uppercase tracking-widest text-xs mb-2">
              Curso Interactivo
            </span>
            <h1 className="text-3xl sm:text-5xl font-serif font-bold text-white mb-4 shadow-sm">
              Los Libros Apócrifos
            </h1>
            <p className="text-slate-300 text-lg max-w-2xl leading-relaxed">
              Un viaje profundo por la historia, la controversia y el contenido de los textos "ocultos" entre el Antiguo y Nuevo Testamento.
            </p>
          </div>
        </div>

        {/* Content Body */}
        <div className="flex-1 p-6">
          <div className="max-w-6xl mx-auto">
            
            {/* Header Breadcrumb (Cosmetic) */}
            <div className="mb-6 flex items-center text-xs font-bold text-slate-400 uppercase tracking-widest">
              <span className="hover:text-royal-500 cursor-pointer" onClick={() => handleNavigate(Section.INTRO)}>Curso</span>
              <span className="mx-2">/</span>
              <span className="text-royal-600">{activeSection.charAt(0).toUpperCase() + activeSection.slice(1)}</span>
            </div>

            {/* Content Routing */}
            {activeSection === Section.HISTORY ? (
              renderHistory()
            ) : activeSection === Section.BOOKS ? (
              renderBooks()
            ) : SECTION_CONTENT[activeSection] ? (
              <TopicViewer data={SECTION_CONTENT[activeSection]} />
            ) : (
              <div>Sección no encontrada</div>
            )}

          </div>
        </div>
      </main>
    </div>
  );
};

export default App;