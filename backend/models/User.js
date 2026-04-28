const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  homeWard: {
    type: String,
    required: true,
  },
});

const User = mongoose.model('User', userSchema);

// Mock user object for testing
const mockUser = {
  id: 'user123',
  name: 'John Doe',
  homeWard: '10', // Changed to 10 to match existing issues
};

module.exports = { User, mockUser };
