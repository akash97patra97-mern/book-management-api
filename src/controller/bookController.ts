import { Request, Response, NextFunction } from 'express';
import * as bookService from '../services/bookService';
import { parseBookCSV } from '../utils/csvParser';
import { info, error as logError } from '../utils/logger';
import fs from 'fs';

export const getBooks = (req: Request, res: Response) => {
  info('Fetching all books');
  const books = bookService.getAllBooks();
  res.json(books);
};

export const getBook = (req: Request, res: Response) => {
  info(`Fetching book with ID: ${req.params.id}`);
  const book = bookService.getBookById(req.params.id as string);
  if (!book) {
    info(`Book not found with ID: ${req.params.id}`);
    return res.status(404).json({ message: 'Book not found' });
  }
  res.json(book);
};

export const createBook = (req: Request, res: Response) => {
  const { title, author, publishedYear } = req.body;
  info(`Creating new book: ${title} by ${author}`);
  
  if (!title || !author || !publishedYear) {
    logError('Create book failed: Missing required fields');
    return res.status(400).json({ message: 'Missing required fields' });
  }

  const newBook = bookService.createBook(title, author, Number(publishedYear));
  info(`Book created successfully with ID: ${newBook.id}`);
  res.status(201).json(newBook);
};

export const updateBook = (req: Request, res: Response) => {
  info(`Updating book with ID: ${req.params.id}`);
  const updatedBook = bookService.updateBook(req.params.id as string, req.body);
  if (!updatedBook) {
    info(`Update failed: Book not found with ID: ${req.params.id}`);
    return res.status(404).json({ message: 'Book not found' });
  }
  res.json(updatedBook);
};

export const deleteBook = (req: Request, res: Response) => {
  info(`Deleting book with ID: ${req.params.id}`);
  const success = bookService.deleteBook(req.params.id as string);
  if (!success) {
    info(`Delete failed: Book not found with ID: ${req.params.id}`);
    return res.status(404).json({ message: 'Book not found' });
  }
  res.status(204).send();
};

export const importBooks = (req: Request, res: Response) => {
  info('Starting bulk import of books');
  if (!req.file) {
    logError('Import failed: No file uploaded');
    return res.status(400).json({ message: 'No file uploaded' });
  }

  try {
    const fileContent = fs.readFileSync(req.file.path, 'utf-8');
    const { books, errors } = parseBookCSV(fileContent);

    const count = bookService.importBooks(books);

    // Clean up uploaded file
    fs.unlinkSync(req.file.path);

    info(`Import processed. Added: ${count}, Errors: ${errors.length}`);
    res.status(201).json({
      message: 'Import processed',
      addedCount: count,
      errors: errors
    });
  } catch (error) {
    logError('Error processing import file', error);
    res.status(500).json({ message: 'Error processing file' });
  }
};