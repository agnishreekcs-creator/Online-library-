
import { Book, Category } from './types';

export const INITIAL_BOOKS: Book[] = [
  {
    id: '1',
    title: 'The Midnight Library',
    author: 'Matt Haig',
    category: Category.FICTION,
    language: 'English',
    coverImage: 'https://picsum.photos/seed/library1/400/600',
    description: 'Between life and death there is a library, and within that library, the shelves go on forever. Every book provides a chance to try another life you could have lived.',
    publishYear: 2020,
    rating: 4.8,
    isFeatured: true
  },
  {
    id: '2',
    title: 'Sapiens: A Brief History of Humankind',
    author: 'Yuval Noah Harari',
    category: Category.NON_FICTION,
    language: 'English',
    coverImage: 'https://picsum.photos/seed/sapiens/400/600',
    description: 'Earth is 4.5 billion years old. In just a fraction of that time, one species among countless others has conquered it: us.',
    publishYear: 2011,
    rating: 4.9,
    isFeatured: true
  },
  {
    id: '3',
    title: 'Advanced Mathematics for Engineers',
    author: 'Dr. Jane Smith',
    category: Category.ACADEMIC,
    language: 'English',
    coverImage: 'https://picsum.photos/seed/math/400/600',
    description: 'Comprehensive guide to advanced engineering mathematics covering calculus, linear algebra, and complex analysis.',
    publishYear: 2022,
    rating: 4.5
  },
  {
    id: '4',
    title: 'Vogue September Issue',
    author: 'Vogue Editorial',
    category: Category.MAGAZINES,
    language: 'English',
    coverImage: 'https://picsum.photos/seed/vogue/400/600',
    description: 'The definitive guide to the upcoming autumn/winter fashion season.',
    publishYear: 2023,
    rating: 4.2
  },
  {
    id: '5',
    title: 'Civil Services Mastery 2024',
    author: 'Arihant Experts',
    category: Category.COMPETITIVE,
    language: 'Hindi',
    coverImage: 'https://picsum.photos/seed/upsc/400/600',
    description: 'A complete preparation module for competitive civil service examinations.',
    publishYear: 2023,
    rating: 4.7
  },
  {
    id: '6',
    title: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    category: Category.FICTION,
    language: 'English',
    coverImage: 'https://picsum.photos/seed/gatsby/400/600',
    description: 'A story of wealth, love, and the American Dream in the Roaring Twenties.',
    publishYear: 1925,
    rating: 4.6
  }
];

export const MOCK_USER = {
  id: 'user_1',
  name: 'Alex Johnson',
  email: 'alex@example.com',
  role: 'admin',
  readingHistory: ['1', '2'],
  bookmarks: ['1', '5']
};
