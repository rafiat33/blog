const express = express('express');
const {createLikes, calculateLikes} = require('../controller/likesController')

const router = express.Router()


route.post('/like/postid',createLikes)
route.get('/likes/postid', calculateLikes)
route.get('/like/:id',findOne)
route.put('/likeupDate:id',upDate)
route.delete('/postDelete/id',Delete)

module.exports = router;


