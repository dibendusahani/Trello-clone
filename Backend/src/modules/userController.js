const pool = require('../config/db');

const getAllUsers = async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT * FROM members');
    res.json({
      status: true,
      message: 'Members retrieved successfully',
      data: rows
    });
  } catch (error) {
    next(error);
  }
};

const getUserById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query('SELECT * FROM members WHERE id = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({
        status: false,
        message: 'Member not found'
      });
    }
    res.json({
      status: true,
      message: 'Member retrieved successfully',
      data: rows[0]
    });
  } catch (error) {
    next(error);
  }
};

const createUser = async (req, res, next) => {
  try {
    const { name, avatar_url } = req.body;
    const { v4: uuidv4 } = require('uuid');
    const id = uuidv4();
    
    const [result] = await pool.query(
      'INSERT INTO members (id, name, avatar_url) VALUES (?, ?, ?)',
      [id, name, avatar_url || null]
    );
    res.status(201).json({
      status: true,
      message: 'Member created successfully',
      data: { id, name, avatar_url }
    });
  } catch (error) {
    next(error);
  }
};

const updateUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { name, avatar_url } = req.body;
    await pool.query(
      'UPDATE members SET name = ?, avatar_url = ? WHERE id = ?',
      [name, avatar_url, id]
    );
    res.json({
      status: true,
      message: 'Member updated successfully'
    });
  } catch (error) {
    next(error);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM members WHERE id = ?', [id]);
    res.json({
      status: true,
      message: 'Member deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser
};
