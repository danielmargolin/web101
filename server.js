const express = require('express');
const app = express();
const path = require('path');

app.use(express.static(__dirname));

const books = [
  { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', year: 1925 },
  { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee', year: 1960 },
  { id: 3, title: '1984', author: 'George Orwell', year: 1949 }
];

// API endpoint to return a book wrapped in a div
app.get('/api/book/:id', (req, res) => {
  const bookId = parseInt(req.params.id, 10);
  const book = books.find(b => b.id === bookId);
  if (!book) {
    return res.status(404).send('<div>Book not found</div>');
  }
  res.send(`
    <div>
      <h2>${book.title}</h2>
      <p><strong>Author:</strong> ${book.author}</p>
      <p><strong>Year:</strong> ${book.year}</p>
    </div>
  `);
});

app.get('/book/:id', (req, res) => {
  const bookId = parseInt(req.params.id, 10);
  const book = books.find(b => b.id === bookId);
  if (!book) {
    return res.status(404).send('<h1>Book not found</h1>');
  }
  res.send(`
    <html>
      <head><title>${book.title}</title></head>
      <body>
        <h1>${book.title}</h1>
        <p><strong>Author:</strong> ${book.author}</p>
        <p><strong>Year:</strong> ${book.year}</p>
      </body>
    </html>
  `);
});

app.get('/api/json/book/:id', (req, res) => {
  const bookId = parseInt(req.params.id, 10);
  const book = books.find(b => b.id === bookId);
  if (!book) {
    return res.status(404).json({ error: 'Book not found' });
  }
  res.json(book);
});

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}/`);
});
