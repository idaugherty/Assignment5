/**
     *this code creates a basic express server
     it tells the server to serve static files from a 
     'public directory'
     && parses incoming form data (login)
     */

const express = require("express");
const app = express();
const PORT = 3000;

app.use(express.static("public"));
app.use(express.urlencoded({ extended: true }));

// Start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});

/***
 * checks if the username and password matches the login credentials
 */
app.post("/login", (req, res) => {
  const { username, password } = req.body;

  // Hardcoded user credentials
  const validUsername = "admin";
  const validPassword = "12345";

  // Validate credentials
  if (username === validUsername && password === validPassword) {
    res.json({ success: true });
  } else {
    res.json({ success: false });
  }
});
