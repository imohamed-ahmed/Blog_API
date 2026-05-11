const mongoose = require('mongoose')




const commentSchema = new mongoose.Schema({
    content: {
        type: String,
        required: true,
        trim: true
    },
    author: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'user'
    }, post: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'post'
    }
}, {
    timestamps: true
})
const Comment = mongoose.model("comment", commentSchema)


module.exports = Comment