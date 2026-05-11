const asyncWrapper = require("../middlewares/asyncWrapper");
const Post = require("../models/postmodel");
const httpstatus = require('../utils/httpstatus')
const appError = require('../utils/appErrors')
const User = require('../models/usermodel');

const Comment = require("../models/commentsmodel");



const createPost = asyncWrapper(async (req, res, next) => {

    const { content } = req.body

    const cleanContent = content.trim()
    if (!cleanContent) {
        const error = appError.Create("post can`t be empty", httpstatus.FAIL, 401)

        return next(error)

    }

    const authorId = req.currentUser.id

    const newPost = new Post({ content, author: authorId })

    await newPost.save()
    res.status(201).json({ status: httpstatus.SUCCESS, Data: { post: newPost } })


})


const getAllPosts = asyncWrapper(async (req, res, next) => {
    const posts = await Post.find({}, { __v: false }).populate('author', 'firstname-_id').populate('comments', 'content -_id -post').sort({ createdAt: -1 })

    res.status(200).json({ status: httpstatus.SUCCESS, data: { posts } })
})


const getOnePost = asyncWrapper(async (req, res, next) => {

    const postId = req.params.postId

    const post = await Post.findById(postId).populate('author', 'firstname -_id').populate('comments', 'content  -post')

    if (!post) {
        const error = appError.Create("post not found", httpstatus.FAIL, 401)
        return next(error)
    }


    let isLiked = false;
    if (req.currentUser) {
        isLiked = post.likes.some(id => id.equals(req.currentUser.id));
    }

    res.status(200).json({ status: httpstatus.SUCCESS, data: { post: post, likes: post.likes.length, isLiked } })


})



const updatePost = asyncWrapper(async (req, res, next) => {
    const postId = req.params.postId
    const { content } = req.body
    const authorId = req.currentUser.id

    const post = await Post.findById(postId)
    if (!post) {
        const error = appError.Create("post not found", httpstatus.FAIL, 404)
        return next(error)


    }

    const ownership = post.author.toString() == authorId

    if (!ownership) {

        const error = appError.Create("You do not have permission to edit the post.", httpstatus.FAIL, 403)
        return next(error)

    }

    const cleanContent = content.trim()

    if (!cleanContent) {
        const error = appError.Create("content can`t be empty", httpstatus.FAIL, 400)
        return next(error)


    }
    post.content = cleanContent
    await post.save()

    res.status(200).json({ status: httpstatus.SUCCESS, data: { post } })




})


const deletePost = asyncWrapper(async (req, res, next) => {
    const postId = req.params.postId
    const authorId = req.currentUser.id

    const post = await Post.findById(postId).populate('comments')
    if (!post) {
        const error = appError.Create("post not found", httpstatus.FAIL, 404)
        return next(error)

    }
    if (post.author.toString() !== authorId) {
        const error = appError.Create("You do not have permission to delete the post.", httpstatus.FAIL, 403)
        return next(error)

    }
    await Comment.deleteMany({ post: postId })



    await Post.findByIdAndDelete(postId)

    res.status(200).json({ status: httpstatus.SUCCESS, data: "the post is deleted" })



})
const toggleLike = asyncWrapper(async (req, res, next) => {
    const postId = req.params.postId;
    const authorId = req.currentUser.id;

    const post = await Post.findById(postId);

    if (!post) {
        return next(appError.Create("post not found", httpstatus.FAIL, 404));
    }


    const isLiked = post.likes.some(id => id.equals(authorId));

    if (isLiked) {

        await Post.updateOne({ _id: postId }, { $pull: { likes: authorId } });
        return res.status(200).json({
            status: httpstatus.SUCCESS,
            message: "Like removed successfully"
        });
    } else {

        await Post.updateOne({ _id: postId }, { $push: { likes: authorId } });
        return res.status(200).json({
            status: httpstatus.SUCCESS,
            message: "Post liked successfully"
        });
    }
});




module.exports = {
    createPost, getAllPosts, getOnePost, updatePost, deletePost, toggleLike
}