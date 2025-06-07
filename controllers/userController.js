const mongoose = require('mongoose');
const User = require('../models/User');

exports.getAllUsers = async (req, res) => {
  const users = await User.find();
  res.json(users);
};

exports.createUser = async (req, res) => {
  const user = await User.create(req.body);
  console.log(user,'user')
  res.json(user);
};


// GET /user/:id - Fetch user by ID
exports.getUserById = async (req, res) => {
    try {
       
      const id = req.params.id;
        console.log(id,'idss')
      // Validate ObjectId
      if (!mongoose.Types.ObjectId.isValid(id)) {
        return res.status(400).json({ error: 'Invalid User ID format' });
      }
  
      // Convert string to ObjectId and query using find()
      const objectId = new mongoose.Types.ObjectId(id);
      console.log(objectId,'objectid')
      const user = await User.find({ _id: objectId });
  
      if (!user || user.length === 0) {
        return res.status(404).json({ message: 'user not found' });
      }
  
      res.json(user[0]); // Return the first (and only) match
    } catch (err) {
      res.status(500).json({ error: 'Error retrieving user', details: err.message });
    }
  };
  
