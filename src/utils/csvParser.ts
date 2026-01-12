import { Book } from '../types/book';
import { v4 as uuidv4 } from 'uuid';

export interface ParsedResult {
  books: Book[];
  errors: string[];
}

export const parseBookCSV = (csvData: string): ParsedResult => {
  // Remove BOM (Windows CSV fix)
  csvData = csvData.replace(/^\uFEFF/, '');

  const lines = csvData.split(/\r?\n/).filter(line => line.trim() !== '');
  const books: Book[] = [];
  const errors: string[] = [];

  // Remove header row explicitly
  const dataLines = lines.slice(1);

  dataLines.forEach((line, index) => {
    const parts = line.split(',');

    if (parts.length !== 3) {
      errors.push(`Row ${index + 2}: Invalid format. Expected title,author,publishedYear`);
      return;
    }

    const [title, author, yearStr] = parts.map(p => p.trim());
    const publishedYear = Number(yearStr);

    if (!title || !author || !Number.isInteger(publishedYear)) {
      errors.push(`Row ${index + 2}: Missing data or invalid year.`);
      return;
    }

    books.push({
      id: uuidv4(),
      title,
      author,
      publishedYear
    });
  });

  return { books, errors };
};
