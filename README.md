# Book Management API

A REST API built with Node.js, Express, and TypeScript for managing a collection of books.

## Features

- CRUD operations for Books
- Bulk Import via CSV (Manual validation)
- TypeScript for type safety
- Centralized Error Handling
- Unit Tests with Jest

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Start the server:
   ```bash
   npm run dev
   ```

3. Run tests:
   ```bash
   npm test
   ```

## API Endpoints

- `GET /books` - List all books
- `GET /books/:id` - Get book details
- `POST /books` - Create a book
  - Body: `{ "title": "String", "author": "String", "publishedYear": Number }`
- `PUT /books/:id` - Update a book
- `DELETE /books/:id` - Delete a book
- `POST /books/import` - Bulk import via CSV
  - Key: `file` (Upload a .csv file)
  - CSV Format: `title,author,publishedYear`

## Environment Variables
- `PORT`: Server port (default 3000)