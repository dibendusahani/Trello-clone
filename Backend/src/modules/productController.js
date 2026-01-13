const pool = require('../config/db');

const getAllProducts = async (req, res, next) => {
  try {
    const [rows] = await pool.query('SELECT * FROM boards');
    res.json({
      status: true,
      message: 'Boards retrieved successfully',
      data: rows
    });
  } catch (error) {
    next(error);
  }
};

const getProductById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const [rows] = await pool.query('SELECT * FROM boards WHERE id = ?', [id]);
    if (rows.length === 0) {
      return res.status(404).json({
        status: false,
        message: 'Board not found'
      });
    }
    res.json({
      status: true,
      message: 'Board retrieved successfully',
      data: rows[0]
    });
  } catch (error) {
    next(error);
  }
};

const createProduct = async (req, res, next) => {
  try {
    const { title, background } = req.body;
    const { v4: uuidv4 } = require('uuid');
    const id = uuidv4();
    
    const [result] = await pool.query(
      'INSERT INTO boards (id, title, background) VALUES (?, ?, ?)',
      [id, title, background || null]
    );
    res.status(201).json({
      status: true,
      message: 'Board created successfully',
      data: { id, title, background }
    });
  } catch (error) {
    next(error);
  }
};

const updateProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { title, background } = req.body;
    await pool.query(
      'UPDATE boards SET title = ?, background = ? WHERE id = ?',
      [title, background, id]
    );
    res.json({
      status: true,
      message: 'Board updated successfully'
    });
  } catch (error) {
    next(error);
  }
};

const deleteProduct = async (req, res, next) => {
  try {
    const { id } = req.params;
    await pool.query('DELETE FROM boards WHERE id = ?', [id]);
    res.json({
      status: true,
      message: 'Board deleted successfully'
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct
};
