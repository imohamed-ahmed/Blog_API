const mongoose = require('mongoose')




const validator = require('validator')


const userSchema = new mongoose.Schema({
    firstname: {
        type: String,
        required: true,
        trim: true
    }, lastname: {
        type: String,
        required: true,
        trim: true
    }, Email: {
        type: String,
        required: true,
        trim: true,
        unique: true,
        validate: {
            validator: (value) => validator.isEmail(value),
            message: 'please enter a valid email'
        }
    },
    password: {
        type: String,
        required: true,
        trim: true
    }, token: {
        type: String
    }, role: {
        type: String,
        enum: ['user', 'admin'],
        default: 'user'
    }, avatar: {
        type: String,
        default: 'uploads/profile.png'
    }
})
const User = mongoose.model("user", userSchema)

module.exports = User