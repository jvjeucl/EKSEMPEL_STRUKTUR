// controllers/userController.js
const userModel = require('../models/userModel');

// GET /users
const getAllUsers = (req, res) => {
  try {
    const users = userModel.getAllUsers();
    
    res.json({
      success: true,
      count: users.length,
      data: users
    });
  } catch (error) {
    next(error); // Send til error handler
  }
};

// Create med async/await
const createUser = async (req, res, next) => {
  try {
    const { name, email } = req.body;
    
    // Validation
    if (!name || !email) {
      const error = new Error('Name and email required');
      error.status = 400;
      throw error;
    }
    
    const newUser = await userModel.createUser({ name, email });
    
    res.status(201).json({
      success: true,
      data: newUser
    });
  } catch (error) {
    next(error);
  }
};

const getUserById = async (req, res, next) => {
    try {
      const userId = req.params.id;
      const user = await userModel.getUserById(userId);
      
      if (!user) {
        return res.status(404).json({
          success: false,
          error: 'User not found'
        });
      }
      
      res.json({
        success: true,
        data: user
      });
    } catch (error) {
      next(error);
    }
  };