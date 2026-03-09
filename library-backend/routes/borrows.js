const express = require("express");
const router = express.Router();
const db = require("../db");

// GET borrows
router.get("/", async (req, res) => {
  const result = await db.query(`
    SELECT b.id, u.name AS user, bk.title AS book,
           b.issue_date, b.status
    FROM borrows b
    JOIN users u ON b.user_id = u.id
    JOIN books bk ON b.book_id = bk.id
    ORDER BY b.id DESC
  `);

  res.json(result.rows);
});

// ISSUE book
router.post("/", async (req, res) => {
  const { user_id, book_id } = req.body;

  await db.query(
    "INSERT INTO borrows (user_id, book_id) VALUES ($1,$2)",
    [user_id, book_id]
  );

  await db.query(
    "UPDATE books SET status='Borrowed' WHERE id=$1",
    [book_id]
  );

  res.json({ message: "Book issued" });
});

module.exports = router;