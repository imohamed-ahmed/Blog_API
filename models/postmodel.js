const mongoose = require('mongoose')
const User = require('./usermodel')




const postschema = new mongoose.Schema({
    content: {
        type: String,
        required: true,
        trim: true
    },
    author: {

        type: mongoose.Schema.Types.ObjectId,
        ref: 'user',
        required: true
    }, likes: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'user',

        }
    ]
}, {
    timestamps: true
});


postschema.virtual('comments', {
    ref: 'comment',          // اسم موديل التعليقات
    localField: '_id',       // الحقل الموجود في البوست
    foreignField: 'post'     // الحقل الموجود في التعليق ويشير للبوست
});

// تأكد من تفعيل الـ Virtuals عند تحويل البيانات لـ JSON
postschema.set('toObject', { virtuals: true });
postschema.set('toJSON', { virtuals: true });

const Post = mongoose.model("post", postschema)

module.exports = Post