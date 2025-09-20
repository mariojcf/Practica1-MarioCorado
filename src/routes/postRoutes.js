const express = require('express');
const router = express.Router();

// Importar controladores
const {
  createPost,
  getLatestPosts,
  getPostsByUser,
  getFollowedPosts,
  searchPosts
} = require('../controllers/postController');

// Definir rutas
router.post('/', createPost);
router.get('/latest', getLatestPosts);
router.get('/user/:userId', getPostsByUser);
router.get('/followed', getFollowedPosts);
router.get('/search', searchPosts);

module.exports = router;