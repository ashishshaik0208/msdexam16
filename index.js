const express = require("express");
const app = express();
app.use(express.json());

let books = [
  { id: 1, title: "The Alchemist", author: "Paulo Coelho" },
  { id: 2, title: "Atomic Habits", author: "James Clear" },
  { id: 3, title: "Harry Potter", author: "J.K. Rowling" }
];

let users = [
  { id: 1, name: "Alice", subscribed: true, borrowed: [1] },
  { id: 2, name: "Bob", subscribed: false, borrowed: [] }
];


app.get("/books", (req, res) => {
  res.json(books);
});
app.put("/users/:id/subscribe", (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  user.subscribed = true;
  res.json({ message: `${user.name} is now subscribed.` });
});


app.post("/borrow", (req, res) => {
  const { userId, bookId } = req.body;
  const user = users.find(u => u.id == userId);
  const book = books.find(b => b.id == bookId);

  if (!user || !book)
    return res.status(404).json({ message: "User or book not found" });

  if (!user.subscribed)
    return res.status(403).json({ message: "User is not subscribed" });

  if (user.borrowed.includes(bookId))
    return res.json({ message: "Book already borrowed" });

  user.borrowed.push(bookId);
  res.json({ message: `${user.name} borrowed "${book.title}"` });
});

app.post("/return", (req, res) => {
  const { userId, bookId } = req.body;
  const user = users.find(u => u.id == userId);

  if (!user) return res.status(404).json({ message: "User not found" });

  user.borrowed = user.borrowed.filter(id => id !== bookId);
  res.json({ message: `${user.name} returned book with ID ${bookId}` });
});


app.get("/books/:id", (req, res) => {
  const book = books.find(b => b.id == req.params.id);
  if (!book) return res.status(404).json({ message: "Book not found" });
  res.json(book);
});


app.get("/users/:id/history", (req, res) => {
  const user = users.find(u => u.id == req.params.id);
  if (!user) return res.status(404).json({ message: "User not found" });

  const borrowedBooks = books.filter(b => user.borrowed.includes(b.id));
  res.json({
    user: user.name,
    borrowedBooks
  });
});


const PORT = 3000;
app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
