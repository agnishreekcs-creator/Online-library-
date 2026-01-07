
import React, { useState, useEffect, useMemo } from 'react';
import { Book, User, ViewState, Category } from './types';
import { INITIAL_BOOKS, MOCK_USER } from './constants';
import BookCard from './components/BookCard';
import BookDetailsModal from './components/BookDetailsModal';
import Reader from './components/Reader';
import AdminPanel from './components/AdminPanel';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('home');
  const [books, setBooks] = useState<Book[]>(INITIAL_BOOKS);
  const [user] = useState<User>(MOCK_USER);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<Category | 'All'>('All');
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [readingBook, setReadingBook] = useState<Book | null>(null);

  const filteredBooks = useMemo(() => {
    return books.filter(book => {
      const matchesSearch = book.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                            book.author.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || book.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [books, searchQuery, selectedCategory]);

  const featuredBooks = useMemo(() => books.filter(b => b.isFeatured), [books]);

  const handleAddBook = (newBook: Book) => {
    setBooks(prev => [newBook, ...prev]);
  };

  const handleDeleteBook = (id: string) => {
    setBooks(prev => prev.filter(b => b.id !== id));
  };

  const handleStartReading = (book: Book) => {
    setReadingBook(book);
    setSelectedBook(null);
  };

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navigation */}
      <nav className="sticky top-0 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2 cursor-pointer" onClick={() => setView('home')}>
              <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-indigo-200">
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M10.394 2.827a1 1 0 00-.788 0l-7 3a1 1 0 000 1.848l7 3a1 1 0 00.788 0l7-3a1 1 0 000-1.848l-7-3zM3.94 10.06a1 1 0 011.288-.576L10 11.539l4.772-2.055a1 1 0 11.788 1.848l-5 2.143a1 1 0 01-.788 0l-5-2.143a1 1 0 01-.576-1.288zM3.94 14.06a1 1 0 011.288-.576L10 15.539l4.772-2.055a1 1 0 11.788 1.848l-5 2.143a1 1 0 01-.788 0l-5-2.143a1 1 0 01-.576-1.288z" />
                </svg>
              </div>
              <span className="text-2xl font-bold serif tracking-tight text-gray-900 hidden sm:block">Lumina</span>
            </div>

            <div className="flex-1 max-w-lg mx-8 hidden md:block">
              <div className="relative group">
                <span className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <svg className="h-5 h-5 text-gray-400 group-focus-within:text-indigo-500 transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </span>
                <input 
                  type="text"
                  placeholder="Search titles, authors, genres..."
                  className="block w-full pl-11 pr-4 py-3 bg-gray-50 border-transparent border focus:border-indigo-500 focus:ring-0 focus:bg-white rounded-2xl text-sm transition-all"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            <div className="flex items-center gap-4">
              <button 
                onClick={() => setView('catalog')}
                className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${view === 'catalog' ? 'bg-indigo-50 text-indigo-600' : 'text-gray-600 hover:bg-gray-50'}`}
              >
                Catalog
              </button>
              {user.role === 'admin' && (
                <button 
                  onClick={() => setView('admin')}
                  className={`px-4 py-2 rounded-lg text-sm font-semibold transition-colors ${view === 'admin' ? 'bg-indigo-50 text-indigo-600' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  Admin
                </button>
              )}
              <button className="relative w-10 h-10 rounded-full bg-gray-200 overflow-hidden border-2 border-white shadow-sm">
                <img src="https://picsum.photos/seed/user1/100" alt="Profile" />
              </button>
            </div>
          </div>
        </div>
      </nav>

      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
        {view === 'home' && (
          <div className="space-y-16 animate-in fade-in duration-700">
            {/* Hero Section */}
            <section className="relative rounded-[2rem] overflow-hidden bg-indigo-900 text-white p-8 md:p-16 flex flex-col md:flex-row items-center gap-12">
              <div className="relative z-10 flex-1 space-y-6">
                <span className="inline-block px-4 py-1 rounded-full bg-white/20 backdrop-blur-md text-sm font-semibold">New Arrivals Every Day</span>
                <h1 className="text-4xl md:text-6xl font-bold serif leading-tight">Your Infinite Library, <br/><span className="text-indigo-300 italic">Everywhere.</span></h1>
                <p className="text-indigo-100 text-lg max-w-lg leading-relaxed">
                  Discover over 2 million digital books across dozens of genres. Start your reading journey today with the world's most advanced digital library.
                </p>
                <div className="flex flex-wrap gap-4 pt-4">
                  <button 
                    onClick={() => setView('catalog')}
                    className="bg-white text-indigo-900 px-8 py-4 rounded-2xl font-bold hover:scale-105 transition-transform shadow-xl"
                  >
                    Explore Catalog
                  </button>
                  <button className="bg-indigo-600/30 border border-indigo-400/30 backdrop-blur-md text-white px-8 py-4 rounded-2xl font-bold hover:bg-indigo-600 transition-all">
                    View Membership
                  </button>
                </div>
              </div>
              <div className="flex-1 relative w-full md:w-auto flex justify-center">
                <div className="grid grid-cols-2 gap-4">
                  <img src={featuredBooks[0]?.coverImage} className="w-40 h-60 rounded-xl shadow-2xl rotate-[-6deg] translate-y-4" alt="Featured 1" />
                  <img src={featuredBooks[1]?.coverImage} className="w-40 h-60 rounded-xl shadow-2xl rotate-[12deg]" alt="Featured 2" />
                </div>
              </div>
            </section>

            {/* Categories */}
            <section>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold serif text-gray-900">Explore by Genre</h2>
                <button className="text-indigo-600 font-semibold hover:underline">View All</button>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
                {Object.values(Category).map(cat => (
                  <button 
                    key={cat}
                    onClick={() => {
                      setSelectedCategory(cat);
                      setView('catalog');
                    }}
                    className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all text-center group"
                  >
                    <div className="w-12 h-12 mx-auto mb-4 bg-indigo-50 rounded-xl flex items-center justify-center text-indigo-600 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    </div>
                    <span className="font-bold text-gray-800">{cat}</span>
                  </button>
                ))}
              </div>
            </section>

            {/* Featured Picks */}
            <section>
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-2xl font-bold serif text-gray-900">Featured Librarian's Choice</h2>
                <div className="flex gap-2">
                  <button className="p-2 border rounded-full hover:bg-gray-100"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M15 19l-7-7 7-7" strokeWidth={2}/></svg></button>
                  <button className="p-2 border rounded-full hover:bg-gray-100"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M9 5l7 7-7 7" strokeWidth={2}/></svg></button>
                </div>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-6">
                {books.slice(0, 6).map(book => (
                  <BookCard key={book.id} book={book} onClick={setSelectedBook} />
                ))}
              </div>
            </section>
          </div>
        )}

        {view === 'catalog' && (
          <div className="animate-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col md:flex-row gap-8">
              {/* Sidebar Filters */}
              <aside className="w-full md:w-64 space-y-8">
                <div>
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Categories</h3>
                  <div className="space-y-2">
                    <button 
                      onClick={() => setSelectedCategory('All')}
                      className={`w-full text-left px-4 py-2 rounded-xl text-sm font-semibold transition-all ${selectedCategory === 'All' ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'text-gray-600 hover:bg-gray-100'}`}
                    >
                      All Books
                    </button>
                    {Object.values(Category).map(cat => (
                      <button 
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`w-full text-left px-4 py-2 rounded-xl text-sm font-semibold transition-all ${selectedCategory === cat ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'text-gray-600 hover:bg-gray-100'}`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">Reading Progress</h3>
                  <div className="bg-indigo-50 p-4 rounded-2xl">
                    <p className="text-xs font-bold text-indigo-600 mb-2">Ongoing</p>
                    <p className="text-sm font-bold text-indigo-900 mb-1">The Great Gatsby</p>
                    <div className="w-full bg-indigo-200 h-1.5 rounded-full overflow-hidden">
                      <div className="bg-indigo-600 h-full w-[45%]"></div>
                    </div>
                    <p className="text-[10px] text-indigo-400 mt-2 text-right">45% complete</p>
                  </div>
                </div>
              </aside>

              {/* Grid Area */}
              <div className="flex-1">
                <div className="flex justify-between items-end mb-8">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900 serif">{selectedCategory === 'All' ? 'Full Catalog' : selectedCategory}</h1>
                    <p className="text-gray-500">{filteredBooks.length} titles available</p>
                  </div>
                  <div className="flex items-center gap-2 bg-white p-1 rounded-xl border border-gray-100 shadow-sm">
                    <button className="p-2 bg-gray-50 text-indigo-600 rounded-lg"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M4 6h16M4 12h16M4 18h16" strokeWidth={2}/></svg></button>
                    <button className="p-2 text-gray-400 hover:text-indigo-600 transition-colors"><svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path d="M4 6h16M4 10h16M4 14h16M4 18h16" strokeWidth={2}/></svg></button>
                  </div>
                </div>

                {filteredBooks.length > 0 ? (
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {filteredBooks.map(book => (
                      <BookCard key={book.id} book={book} onClick={setSelectedBook} />
                    ))}
                  </div>
                ) : (
                  <div className="bg-white rounded-3xl p-20 text-center border-2 border-dashed border-gray-200">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-6 text-gray-400">
                      <svg className="w-10 h-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900 mb-2">No books found</h3>
                    <p className="text-gray-500">Try adjusting your filters or search query.</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {view === 'admin' && (
          <div className="animate-in fade-in slide-in-from-left-4 duration-500">
            <AdminPanel 
              books={books} 
              onAddBook={handleAddBook} 
              onDeleteBook={handleDeleteBook} 
            />
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-100 py-12 mt-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10.394 2.827a1 1 0 00-.788 0l-7 3a1 1 0 000 1.848l7 3a1 1 0 00.788 0l7-3a1 1 0 000-1.848l-7-3zM3.94 10.06a1 1 0 011.288-.576L10 11.539l4.772-2.055a1 1 0 11.788 1.848l-5 2.143a1 1 0 01-.788 0l-5-2.143a1 1 0 01-.576-1.288z" /></svg>
            </div>
            <span className="text-xl font-bold serif tracking-tight text-gray-900">Lumina</span>
          </div>
          <p className="text-gray-500 text-sm">© 2024 Lumina Digital Library. Read freely, live infinitely.</p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors">Privacy</a>
            <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors">Terms</a>
            <a href="#" className="text-gray-400 hover:text-indigo-600 transition-colors">Help</a>
          </div>
        </div>
      </footer>

      {/* Overlays */}
      {selectedBook && (
        <BookDetailsModal 
          book={selectedBook} 
          onClose={() => setSelectedBook(null)} 
          onRead={handleStartReading}
        />
      )}
      
      {readingBook && (
        <Reader 
          book={readingBook} 
          onExit={() => setReadingBook(null)} 
        />
      )}
    </div>
  );
};

export default App;
