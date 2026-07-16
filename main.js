const express = require('express');
const app = express();
const PORT = 3000;

// 1. CRITICAL MIDDLEWARE: This allows Express to read HTML form data
app.use(express.urlencoded({ extended: true }));

// 2. GET ROUTE: Shows the HTML form to the user
app.get('/login', (req, res) => {
  res.send(`
    <center>
    <h2>Sign Up Form</h2>
    <form action="/submit-form" method="POST">
      <label>Name:</label><br>
      <input type="text" name="username" required><br><br>
      
      <label>Email:</label><br>
      <input type="email" name="useremail" required><br><br>
      
      <button type="submit">Submit Data</button>
    </form>
    </center>
  `);
});

// 3. POST ROUTE: Handles the submitted data
app.post('/submit-form', (req, res) => {
  // Both req and res are handled here!
  // 'req.body' contains the form data sent by the browser
  const name = req.body.username;
  const email = req.body.useremail;

  console.log(`Received data in terminal -> Name: ${name}, Email: ${email}`);

  // Send a response back so the browser stops spinning
  res.send(`<h3>Success! Thank you ${name}. We received your email: ${email}</h3>`);
});

app.listen(PORT, () => {
  console.log(`✅ Server running at http://localhost:${PORT}`);
});
