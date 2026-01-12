import { Book } from '../types/book';
import { v4 as uuidv4 } from 'uuid';

// In-memory storage
let books: Book[] = [];

export const getAllBooks = (): Book[] => {
  return books;
};

export const getBookById = (id: string): Book | undefined => {
  return books.find(b => b.id === id);
};

export const createBook = (title: string, author: string, publishedYear: number): Book => {
  const newBook: Book = {
    id: uuidv4(),
    title,
    author,
    publishedYear
  };
  books.push(newBook);
  return newBook;
};

export const updateBook = (id: string, data: Partial<Omit<Book, 'id'>>): Book | null => {
  const index = books.findIndex(b => b.id === id);
  if (index === -1) return null;

  books[index] = { ...books[index], ...data };
  return books[index];
};

export const deleteBook = (id: string): boolean => {
  const initialLength = books.length;
  books = books.filter(b => b.id !== id);
  return books.length !== initialLength;
};

export const importBooks = (newBooks: Book[]): number => {
  books.push(...newBooks);
  return newBooks.length;
};

// Helper for testing to clear DB
export const clearBooks = () => {
  books = [];
};