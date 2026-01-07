
import React, { useState, useEffect } from 'react';
import { Book } from '../types';
import { getBookAISummary } from '../services/geminiService';

interface BookDetailsModalProps {
  book: Book;
  onClose: () => void;
  onRead: (book: Book) => void;
}

const BookDetailsModal: React.FC<BookDetailsModalProps> = ({ book, onClose, onRead }) => {
  const [aiSummary, setAiSummary] = useState<string | null>(null);
  const [loadingSummary, setLoadingSummary] = useState(false);

  useEffect(() => {
    const fetchSummary = async () => {
      setLoadingSummary(true);
      const summary = await getBookAISummary(book.title, book.author);
      setAiSummary(summary);
      setLoadingSummary(false);
    };
    fetchSummary();
  }, [book]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden flex flex-col md:flex-row shadow-2xl animate-in fade-in zoom-in duration-300">
        <div className="w-full md:w-1/3 bg-gray-100 flex items-center justify-center p-8">
          <img 
            src={book.coverImage} 
            alt={book.title}
            className="w-full max-w-[240px] shadow-2xl rounded-lg"
          />
        </div>
        
        <div className="w-full md:w-2/3 p-6 md:p-10 overflow-y-auto relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 p-2 rounded-full hover:bg-gray-100 transition-colors"
          >
            <svg className="w-6 h-6 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="mb-6">
            <span className="px-3 py-1 bg-indigo-100 text-indigo-600 text-sm font-semibold rounded-full mb-4 inline-block">
              {book.category}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold serif text-gray-900 mb-2">{book.title}</h2>
            <p className="text-xl text-gray-600 font-medium">by {book.author}</p>
          </div>

          <div className="grid grid-cols-3 gap-4 mb-8">
            <div className="text-center p-3 bg-gray-50 rounded-xl">
              <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">Language</p>
              <p className="font-semibold text-gray-800">{book.language}</p>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-xl">
              <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">Rating</p>
              <p className="font-semibold text-gray-800">{book.rating}/5.0</p>
            </div>
            <div className="text-center p-3 bg-gray-50 rounded-xl">
              <p className="text-xs text-gray-500 uppercase font-bold tracking-wider mb-1">Year</p>
              <p className="font-semibold text-gray-800">{book.publishYear}</p>
            </div>
          </div>

          <div className="space-y-6 mb-10">
            <div>
              <h4 className="text-lg font-bold text-gray-900 mb-2">Description</h4>
              <p className="text-gray-600 leading-relaxed">{book.description}</p>
            </div>

            <div className="p-5 bg-indigo-50 rounded-2xl border border-indigo-100">
              <div className="flex items-center gap-2 mb-2">
                <svg className="w-5 h-5 text-indigo-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
                <h4 className="text-indigo-900 font-bold">Librarian's AI Summary</h4>
              </div>
              {loadingSummary ? (
                <div className="flex space-x-2 animate-pulse py-2">
                  <div className="h-2 w-full bg-indigo-200 rounded"></div>
                </div>
              ) : (
                <p className="text-indigo-800 italic leading-relaxed text-sm">
                  "{aiSummary}"
                </p>
              )}
            </div>
          </div>

          <div className="flex flex-wrap gap-4 pt-4 border-t border-gray-100">
            <button 
              onClick={() => onRead(book)}
              className="flex-1 bg-indigo-600 hover:bg-indigo-700 text-white font-bold py-4 px-8 rounded-xl transition-all shadow-lg shadow-indigo-200"
            >
              Read Online
            </button>
            <button className="flex items-center justify-center p-4 border-2 border-gray-200 hover:border-indigo-600 hover:text-indigo-600 rounded-xl transition-all group">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
            </button>
            <button className="flex items-center justify-center p-4 border-2 border-gray-200 hover:border-pink-500 hover:text-pink-500 rounded-xl transition-all">
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookDetailsModal;
