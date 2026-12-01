const express = require('express');
const axios = require('axios');
let books = require("./booksdb.js");
let isValid = require("./auth_users.js").isValid;
let users = require("./auth_users.js").users;
const public_users = express.Router();
const BASE_URL = "http://localhost:5000"; // Our own server, called with Axios


public_users.post("/register", (req,res) => {
    const username = req.body.username;
    const password = req.body.password;
  
    if (!username || !password) {
      return res.status(404).json({ message: "Unable to register user. Username and password are required." });
    }
  
    if (!isValid(username)) {
        return res.status(404).json({ message: "User already exists!" });
      }

    users.push({ username: username, password: password }); // Save the new user
    return res.status(200).json({ message: "User successfully registered. Now you can login" });
  });

// Get the book list available in the shop
public_users.get('/',function (req, res) {
    if (Object.keys(books).length === 0) {
        return res.status(404).json({ message: "No books available" });
    }
    return res.status(200).send(JSON.stringify(books, null, 4)); // Neatly formatted JSON
});

// Get book details based on ISBN
public_users.get('/isbn/:isbn',function (req, res) {
  const isbn = req.params.isbn; // Read the ISBN from the URL
  if (!books[isbn]) {
    return res.status(404).json({ message: "Book not found" });
  }
  return res.status(200).send(JSON.stringify(books[isbn], null, 4));
 });    
  
// Get book details based on author
public_users.get('/author/:author',function (req, res) {
    const author = req.params.author;
    const keys = Object.keys(books); // All ISBNs
    let booksByAuthor = [];
    keys.forEach((key) => {
      if (books[key].author === author) {
        booksByAuthor.push({ isbn: key, ...books[key] });
      }
    });
    if (booksByAuthor.length > 0) {
        return res.status(200).send(JSON.stringify({ booksbyauthor: booksByAuthor }, null, 4));
      }
      return res.status(404).json({ message: "No books found for this author" });
  });

// Get all books based on title
public_users.get('/title/:title',function (req, res) {
    const title = req.params.title;
    const keys = Object.keys(books);
    let booksByTitle = [];
    keys.forEach((key) => {
      if (books[key].title === title) {
        booksByTitle.push({ isbn: key, ...books[key] });
      }
    });
    if (booksByTitle.length > 0) {
        return res.status(200).send(JSON.stringify({ booksbytitle: booksByTitle }, null, 4));
      }
      return res.status(404).json({ message: "No books found with this title" });
  });

//  Get book review
public_users.get('/review/:isbn',function (req, res) {
    const isbn = req.params.isbn;
    if (!books[isbn]) {
        return res.status(404).json({ message: "Book not found" });
      }
      return res.status(200).send(JSON.stringify(books[isbn].reviews, null, 4));
  });


// Task 10: Get the list of all books using async/await with Axios
const getAllBooks = async () => {
    const response = await axios.get(`${BASE_URL}/`);
    return response.data;
  };

public_users.get('/async/books', async (req, res) => {
    try {
      const data = await getAllBooks();
      return res.status(200).send(JSON.stringify(data, null, 4));
    } catch (error) {
      return res.status(500).json({ message: "Error fetching books", error: error.message });
    }
});

// Task 11: Get book details based on ISBN using async/await with Axios
const getBookByISBN = async (isbn) => {
    const response = await axios.get(`${BASE_URL}/isbn/${isbn}`);
    return response.data;
  };

  public_users.get('/async/isbn/:isbn', async (req, res) => {
    try {
        const data = await getBookByISBN(req.params.isbn);
        return res.status(200).send(JSON.stringify(data, null, 4));
      } catch (error) {
        return res.status(404).json({ message: "Book not found", error: error.message });
      }
  });

// Task 12: Get book details based on author using async/await with Axios
const getBooksByAuthor = async (author) => {
    const response = await axios.get(`${BASE_URL}/author/${encodeURIComponent(author)}`);
    return response.data;
  };

  public_users.get('/async/author/:author', async (req, res) => {
    try {
        const data = await getBooksByAuthor(req.params.author);
        return res.status(200).send(JSON.stringify(data, null, 4));
      } catch (error) {
        return res.status(404).json({ message: "No books found for this author", error: error.message });
      }
  });

// Task 13: Get book details based on title using async/await with Axios
const getBooksByTitle = async (title) => {
    const response = await axios.get(`${BASE_URL}/title/${encodeURIComponent(title)}`);
    return response.data;
  };

  public_users.get('/async/title/:title', async (req, res) => {
    try {
        const data = await getBooksByTitle(req.params.title);
        return res.status(200).send(JSON.stringify(data, null, 4));
      } catch (error) {
        return res.status(404).json({ message: "No books found with this title", error: error.message });
      }
  });

module.exports.general = public_users;
