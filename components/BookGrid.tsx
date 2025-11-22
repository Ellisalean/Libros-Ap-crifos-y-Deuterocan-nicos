import React from 'react';
import { BookData } from '../types';
import { Book, Calendar, Search, X } from 'lucide-react';

interface BookGridProps {
  books: BookData[];
}

export const BookGrid: React.FC<BookGridProps> = ({ books }) => {
  const [selectedBook, setSelectedBook] = React.useState<BookData | null>(null);
  const [filter, setFilter] = React.useState<string>('Todos');

  const categories = ['Todos', 'Historia', 'Sabiduría', 'Profecía', 'Adición'];

  const filteredBooks = filter === 'Todos' 
    ? books 
    : books.filter(b => b.category === filter);

  return (
    <div className="py-6">
      {/* Filter Tabs */}
      <div className="flex flex-wrap gap-2 mb-8 justify-center">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium transition-colors ${
              filter === cat 
                ? 'bg-royal-500 text-white shadow-md' 
                : 'bg-white text-scholar-700 border border-slate-200 hover:bg-slate-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredBooks.map((book) => (
          <div 
            key={book.id}
            onClick={() => setSelectedBook(book)}
            className="bg-white rounded-xl shadow-sm hover:shadow-xl border border-slate-100 cursor-pointer transition-all duration-300 group overflow-hidden"
          >
            <div className="h-2 bg-scholar-900 group-hover:bg-royal-500 transition-colors w-full"></div>
            <div className="p-6">
              <div className="flex justify-between items-start mb-4">
                <span className={`px-2 py-1 text-xs font-bold rounded uppercase tracking-wide ${
                  book.category === 'Historia' ? 'bg-blue-100 text-blue-800' :
                  book.category === 'Sabiduría' ? 'bg-purple-100 text-purple-800' :
                  book.category === 'Adición' ? 'bg-green-100 text-green-800' :
                  'bg-orange-100 text-orange-800'
                }`}>
                  {book.category}
                </span>
                <span className="flex items-center text-slate-400 text-xs">
                  <Calendar size={12} className="mr-1" />
                  {book.date}
                </span>
              </div>
              
              <h3 className="text-xl font-serif font-bold text-scholar-900 mb-2 group-hover:text-royal-600 transition-colors">
                {book.title}
              </h3>
              
              <p className="text-slate-600 text-sm line-clamp-3 mb-4">
                {book.summary}
              </p>
              
              <div className="flex items-center text-royal-600 text-sm font-medium group-hover:translate-x-1 transition-transform">
                Leer más <Search size={14} className="ml-1" />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal for Book Details */}
      {selectedBook && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-scholar-900/80 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto relative animate-[fadeIn_0.2s_ease-out]">
            <button 
              onClick={() => setSelectedBook(null)}
              className="absolute top-4 right-4 p-2 bg-slate-100 rounded-full hover:bg-red-100 hover:text-red-600 transition-colors"
            >
              <X size={20} />
            </button>
            
            <div className="bg-scholar-50 p-8 pb-4 border-b border-slate-100">
              <span className="text-royal-600 font-bold uppercase text-xs tracking-widest mb-2 block">
                {selectedBook.category}
              </span>
              <h2 className="text-3xl font-serif font-bold text-scholar-900 mb-2">
                {selectedBook.title}
              </h2>
              <p className="text-slate-500 italic flex items-center">
                <Calendar size={16} className="mr-2" />
                Fecha estimada: {selectedBook.date}
              </p>
            </div>
            
            <div className="p-8">
              <h4 className="font-bold text-scholar-900 mb-3 text-lg">Resumen</h4>
              <p className="text-slate-700 mb-6 leading-relaxed">
                {selectedBook.summary}
              </p>
              
              <h4 className="font-bold text-scholar-900 mb-3 text-lg">Puntos Clave</h4>
              <ul className="space-y-3">
                {selectedBook.details.map((detail, idx) => (
                  <li key={idx} className="flex items-start">
                    <span className="flex-shrink-0 w-1.5 h-1.5 bg-royal-500 rounded-full mt-2 mr-3"></span>
                    <span className="text-slate-700">{detail}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 pt-6 border-t border-slate-100">
                 <button 
                  onClick={() => setSelectedBook(null)}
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
};