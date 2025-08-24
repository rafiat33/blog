const express = require('express');
const { createPost } =require('../controller/postController');
const router = express.Router();

router.post("/post", createPost);

router.get('/post',findAll)
router.get('/post/:id',Delete)
router.put('/postupDate:id',update)
router.delete('/postupdate/:id',Delete)

module.exports = router;