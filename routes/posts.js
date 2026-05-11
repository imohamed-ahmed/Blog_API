const express = require('express')


const router = express.Router()
const controller = require('../controllers/postscontrol')
const verifytoken = require('../middlewares/verifytoken')





router.route('/posts').post(verifytoken, controller.createPost).get(controller.getAllPosts)
router.route('/posts/:postId').get(verifytoken, controller.getOnePost)
    .patch(verifytoken, controller.updatePost)
    .delete(verifytoken, controller.deletePost)

router.route('/posts/:postId/like')
    .post(verifytoken, controller.toggleLike);



module.exports = router