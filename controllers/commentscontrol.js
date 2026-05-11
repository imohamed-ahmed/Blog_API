const asyncWrapper = require("../middlewares/asyncWrapper");
const Comment = require("../models/commentsmodel");
const Post = require("../models/postmodel");
const appError = require('../utils/appErrors')
const httpstatus = require('../utils/httpstatus')



const createComment = asyncWrapper(async (req, res, next) => {


    const postId = req.params.postId

    const authorid = req.currentUser.id

    const post = await Post.findById(postId)

    if (!post) {
        const error = appError.Create("the post not found", httpstatus.FAIL, 401)
        return next(error)

    }

    const { content } = req.body
    const cleanContent = content.trim()

    if (!cleanContent) {
        const error = appError.Create("the comment can`t be empty", httpstatus.FAIL, 400)
        return next(error)
    }
    const comment = new Comment({
        content: cleanContent, author: authorid, post: postId
    })

    await comment.save()

    res.status(201).json({
        status: httpstatus.SUCCESS, data: {
            comment
        }
    })






})



const getComments = asyncWrapper(async (req, res, next) => {

    const postId = req.params.postId
    const post = await Post.findById(postId)
    if (!post) {
        const error = appError.Create("post  not found", httpstatus.FAIL, 404)
        return next(error)

    }

    const comments = await Comment.find({ post: postId })

    res.status(200).json({ status: httpstatus.SUCCESS, data: { comments } })
})



const updateComent = asyncWrapper(async (req, res, next) => {
    const commentId = req.params.commentId

    const postId = req.params.postId
    const authorId = req.currentUser.id
    const { content } = req.body

    const comment = await Comment.findById(commentId).populate('post');

    if (!comment) {

        const error = appError.Create("comment not found", httpstatus.FAIL, 400)
        return next(error)
    }

    if (comment.author.toString() !== authorId) {
        const error = appError.Create("don`t have perimission", httpstatus.FAIL, 403)
        return next(error)

    }

    const cleanContent = content.trim()
    if (!cleanContent) {
        const error = appError.Create("comment can not be empty  ", httpstatus.FAIL, 400)
        return next(error)
    }

    comment.content = cleanContent
    await comment.save()
    res.status(200).json({ status: httpstatus.SUCCESS, data: { comment } })

})



const deleteComment = asyncWrapper(async (req, res, next) => {
    const commentId = req.params.commentId

    const authorId = req.currentUser.id




    const comment = await Comment.findById(commentId).populate('post')
    if (!comment) {

        const error = appError.Create("comment not found", httpstatus.FAIL, 404)
        return next(error)
    }

    if (comment.author.toString() !== authorId && comment.post.author.toString() !== authorId) {
        const error = appError.Create("don`t have perimission", httpstatus.FAIL, 403)
        return next(error)

    }

    await Comment.findByIdAndDelete(commentId)

    res.status(200).json({ status: httpstatus.SUCCESS, data: "comment deleted" })


})


module.exports = { createComment, updateComent, getComments, deleteComment }