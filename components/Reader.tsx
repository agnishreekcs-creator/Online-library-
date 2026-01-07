
import React, { useState } from 'react';
import { Book } from '../types';

interface ReaderProps {
  book: Book;
  onExit: () => void;
}

const Reader: React.FC<ReaderProps> = ({ book, onExit }) => {
  const [fontSize, setFontSize] = useState(18);
  const [currentPage, setCurrentPage] = useState(1);

  return (
    <div className="fixed inset-0 z-[60] bg-stone-50 flex flex-col">
      {/* Top Bar */}
      <div className="h-16 bg-white border-b flex items-center justify-between px-6 shadow-sm">
        <div className="flex items-center gap-4">
          <button onClick={onExit} className="p-2 hover:bg-gray-100 rounded-full">
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
          </button>
          <div>
            <h1 className="font-bold text-gray-900 line-clamp-1">{book.title}</h1>
            <p className="text-xs text-gray-500">by {book.author}</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center bg-gray-100 rounded-lg p-1">
            <button onClick={() => setFontSize(Math.max(12, fontSize - 2))} className="p-2 hover:bg-white rounded-md transition-all">A-</button>
            <span className="px-3 font-medium text-sm text-gray-600">{fontSize}px</span>
            <button onClick={() => setFontSize(Math.min(32, fontSize + 2))} className="p-2 hover:bg-white rounded-md transition-all">A+</button>
          </div>
          <button className="hidden sm:flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-medium">
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
            </svg>
            Bookmark
          </button>
        </div>
      </div>

      {/* Main Reading Area */}
      <div className="flex-1 overflow-y-auto p-4 md:p-12 lg:p-24 scroll-smooth">
        <div 
          className="max-w-3xl mx-auto bg-white shadow-xl min-h-screen p-8 md:p-16 rounded-xl border border-stone-200 transition-all duration-300"
          style={{ fontSize: `${fontSize}px`, lineHeight: '1.8' }}
        >
          <div className="serif text-4xl mb-12 text-center text-stone-800 border-b pb-8">
            Chapter {currentPage}: The Beginning
          </div>
          
          <div className="space-y-8 text-stone-700">
            <p>
              The sky above the port was the color of television, tuned to a dead channel. It was one of those mornings where everything seemed to hold its breath, waiting for a catalyst that might never arrive.
            </p>
            <p>
              In the quiet corners of the digital library, pixels hummed with the weight of a thousand lifetimes. Every page turned was a ripple in the sea of knowledge, a small spark of understanding in the vast, cold darkness of the unknown.
            </p>
            <p>
              "You shouldn't be here," a voice echoed through the stacks. It was soft, like silk being dragged across sandpaper. "The library is closed to those who only seek to consume, and not to understand."
            </p>
            <p>
              He didn't look up from the tome. The leather binding was cracked with age, the smell of vanilla and old earth clinging to the yellowed parchment. "Knowledge is not a privilege," he whispered. "It's the air we breathe. Without it, we're just shadows walking in a sunlit world."
            </p>
            <p>
              The shadows shifted. The light from the high clerestory windows caught the dust motes, turning them into swirling galaxies. For a moment, time itself seemed to fold like a well-read page.
            </p>
            {/* Filler text for demonstration */}
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Control */}
      <div className="h-14 bg-white border-t flex items-center justify-center px-6 gap-8">
        <button 
          onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
          className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 flex items-center gap-2"
        >
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Previous
        </button>
        <span className="text-sm font-bold text-gray-900">
          Page {currentPage} of 342
        </span>
        <button 
          onClick={() => setCurrentPage(currentPage + 1)}
          className="p-2 hover:bg-gray-100 rounded-lg text-gray-500 flex items-center gap-2"
        >
          Next
          <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default Reader;
