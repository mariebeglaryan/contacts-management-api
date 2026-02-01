const express = require('express');
const authMiddleware = require('../middleware/authMiddleware');
const {
  createContact,
  getContacts,
  updateContact,
  deleteContact,
} = require('../controllers/contactController');

const router = express.Router();

// Protect everything below
router.use(authMiddleware);

// GET /api/contacts  (list my contacts)
router.get('/', getContacts);

// POST /api/contacts (create)
router.post('/', createContact);

// PUT /api/contacts/:id (update)
router.put('/:id', updateContact);

// DELETE /api/contacts/:id (delete)
router.delete('/:id', deleteContact);

module.exports = router;
