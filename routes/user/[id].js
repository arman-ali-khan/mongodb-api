const express = require('express');
const router = express.Router({ mergeParams: true });
const { getUserById } = require('../../controllers/userController');

router.get('/', getUserById); // Handles /:id

module.exports = router;
