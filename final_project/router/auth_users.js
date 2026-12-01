const express = require('express');
const jwt = require('jsonwebtoken');
let books = require("./booksdb.js");
const regd_users = express.Router();

let users = [];

const isValid = (username)=>{ //returns boolean
  // A username is valid if no one has registered it yet
  let userswithsamename = users.filter((user) => user.username === username);
  return userswithsamename.length === 0;
}

const authenticatedUser = (username,password)=>{ //returns boolean
  // True if a registered user has this username and password
  let validusers = users.filter((user) => user.username === username && user.password === password);
  return validusers.length > 0;
}

//only registered users can login
regd_users.post("/login", (req,res) => {
  //Write your code here
  return res.status(300).json({message: "Yet to be implemented"});
});

// Add a book review
regd_users.put("/auth/review/:isbn", (req, res) => {
  //Write your code here
  return res.status(300).json({message: "Yet to be implemented"});
});

module.exports.authenticated = regd_users;
module.exports.isValid = isValid;
module.exports.users = users;
