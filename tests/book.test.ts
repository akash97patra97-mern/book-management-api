import request from 'supertest';
import app from '../src/app';
import { clearBooks } from '../src/services/bookService';

describe('Book API', () => {
  beforeEach(() => {
    clearBooks();
  });

  it('should create a new book', async () => {
    const res = await request(app)
      .post('/books')
      .send({
        title: 'The Great Gatsby',
        author: 'F. Scott Fitzgerald',
        publishedYear: 1925
      });

    expect(res.status).toBe(201);
    expect(res.body.title).toBe('The Great Gatsby');
    expect(res.body.id).toBeDefined();
  });

  it('should get all books', async () => {
    // Create a book first
    await request(app).post('/books').send({
      title: '1984',
      author: 'George Orwell',
      publishedYear: 1949
    });

    const res = await request(app).get('/books');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    expect(res.body.length).toBe(1);
  });

  it('should get a book by id', async () => {
    const createRes = await request(app).post('/books').send({
      title: 'To Kill a Mockingbird',
      author: 'Harper Lee',
      publishedYear: 1960
    });
    const bookId = createRes.body.id;

    const res = await request(app).get(`/books/${bookId}`);
    expect(res.status).toBe(200);
    expect(res.body.title).toBe('To Kill a Mockingbird');
  });

  it('should return 404 for non-existent book id', async () => {
    const res = await request(app).get('/books/99999');
    expect(res.status).toBe(404);
  });

  it('should update a book', async () => {
    const createRes = await request(app).post('/books').send({
      title: 'Original Title',
      author: 'Author',
      publishedYear: 2000
    });
    const bookId = createRes.body.id;

    const res = await request(app).put(`/books/${bookId}`).send({
      title: 'Updated Title',
      author: 'Author',
      publishedYear: 2001
    });

    expect(res.status).toBe(200);
    expect(res.body.title).toBe('Updated Title');
    expect(res.body.publishedYear).toBe(2001);
  });

  it('should return 404 when updating non-existent book', async () => {
    const res = await request(app).put('/books/99999').send({
      title: 'Updated Title',
      author: 'Author',
      publishedYear: 2001
    });
    expect(res.status).toBe(404);
  });

  it('should delete a book', async () => {
    const createRes = await request(app).post('/books').send({
      title: 'Book to Delete',
      author: 'Author',
      publishedYear: 2000
    });
    const bookId = createRes.body.id;

    const res = await request(app).delete(`/books/${bookId}`);
    expect(res.status).toBe(204);

    const getRes = await request(app).get(`/books/${bookId}`);
    expect(getRes.status).toBe(404);
  });

  it('should return 404 when deleting non-existent book', async () => {
    const res = await request(app).delete('/books/99999');
    expect(res.status).toBe(404);
  });

  it('should import books from csv', async () => {
    const csvContent = 'title,author,publishedYear\nBook1,Author1,2001\nBook2,Author2,2002';
    const buffer = Buffer.from(csvContent, 'utf-8');

    const res = await request(app)
      .post('/books/import')
      .attach('file', buffer, 'books.csv');

    expect(res.status).toBeLessThan(300);

    const booksRes = await request(app).get('/books');
    expect(booksRes.body.length).toBe(2);
    const titles = booksRes.body.map((b: any) => b.title);
    expect(titles).toContain('Book1');
    expect(titles).toContain('Book2');
  });
});