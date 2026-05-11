const express = require('express')

const controller = require('../controllers/commentscontrol')
const verifytoken = require('../middlewares/verifytoken')
const router = express.Router()




router.route('/posts/:postId/comments').post(verifytoken, controller.createComment)
    .get(controller.getComments)



router.route('/posts/:postId/comments/:commentId').patch(verifytoken, controller.updateComent)
    .delete(verifytoken, controller.deleteComment)



module.exports = router