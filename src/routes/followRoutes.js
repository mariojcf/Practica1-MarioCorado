const express = require('express');
const router = express.Router();
const { followUser, unfollowUser } = require('../controllers/followController');

router.post('/follow/:userId',followUser);
router.delete('/unfollow/:userId',unfollowUser);

module.exports = router;