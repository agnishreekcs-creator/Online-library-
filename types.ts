
export enum Category {
  FICTION = 'Fiction',
  NON_FICTION = 'Non-Fiction',
  ACADEMIC = 'Academic',
  MAGAZINES = 'Magazines',
  COMPETITIVE = 'Competitive Exam'
}

export interface Book {
  id: string;
  title: string;
  author: string;
  category: Category;
  language: string;
  coverImage: string;
  description: string;
  publishYear: number;
  rating: number;
  pdfUrl?: string;
  isFeatured?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  readingHistory: string[]; // IDs of books
  bookmarks: string[]; // IDs of books
}

export type ViewState = 'home' | 'catalog' | 'profile' | 'admin' | 'reader';
