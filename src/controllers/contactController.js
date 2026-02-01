const mongoose = require('mongoose');
const Contact = require('../models/Contact');

function isValidObjectId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

exports.createContact = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { name, email, phone, notes } = req.body || {};

    if (!name || String(name).trim().length === 0) {
      return res.status(400).json({ message: 'Name is required.' });
    }

    const contact = await Contact.create({
      user: userId,
      name: String(name).trim(),
      email: email ? String(email).trim().toLowerCase() : undefined,
      phone: phone ? String(phone).trim() : undefined,
      notes: notes ? String(notes).trim() : undefined,
    });

    return res.status(201).json({ message: 'Contact created.', contact });
  } catch (err) {
    return next(err);
  }
};

exports.getContacts = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const contacts = await Contact.find({ user: userId }).sort({ createdAt: -1 });

    return res.status(200).json({ contacts });
  } catch (err) {
    return next(err);
  }
};

exports.updateContact = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid contact id.' });
    }

    // Only allow specific fields to be updated
    const { name, email, phone, notes } = req.body || {};
    const update = {};

    if (name !== undefined) {
      if (String(name).trim().length === 0) {
        return res.status(400).json({ message: 'Name cannot be empty.' });
      }
      update.name = String(name).trim();
    }

    if (email !== undefined) update.email = email ? String(email).trim().toLowerCase() : '';
    if (phone !== undefined) update.phone = phone ? String(phone).trim() : '';
    if (notes !== undefined) update.notes = notes ? String(notes).trim() : '';

    // Ownership check happens in the query: { _id: id, user: userId }
    const updated = await Contact.findOneAndUpdate(
      { _id: id, user: userId },
      update,
      { new: true }
    );

    if (!updated) {
      // Either contact doesn't exist or doesn't belong to this user
      return res.status(404).json({ message: 'Contact not found.' });
    }

    return res.status(200).json({ message: 'Contact updated.', contact: updated });
  } catch (err) {
    return next(err);
  }
};

exports.deleteContact = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const { id } = req.params;

    if (!isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid contact id.' });
    }

    const deleted = await Contact.findOneAndDelete({ _id: id, user: userId });

    if (!deleted) {
      return res.status(404).json({ message: 'Contact not found.' });
    }

    return res.status(200).json({ message: 'Contact deleted.' });
  } catch (err) {
    return next(err);
  }
};
