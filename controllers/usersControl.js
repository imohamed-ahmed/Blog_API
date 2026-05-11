const asyncWrapper = require("../middlewares/asyncWrapper")
const User = require('../models/usermodel')
const httpstatus = require('../utils/httpstatus')
const bcrypt = require('bcrypt')
const appError = require('../utils/appErrors')
const validator = require('validator');
const generateToken = require("../utils/generateToken")
const { validationResult } = require('express-validator');







const getusers = asyncWrapper(async (req, res) => {
    const users = await User.find({}, { __v: false, password: false })

    res.status(200).json({ status: httpstatus.SUCCESS, data: { users } })

})


const SignUp = asyncWrapper(async (req, res, next) => {



    const { firstname, lastname, Email, password, role } = req.body

    const olduser = await User.findOne({ Email: Email })

    if (olduser) {
        const error = appError.Create("this email already exists.", httpstatus.FAIL, 401)

        return next(error)

    }




    const hashedPassword = await bcrypt.hash(password, 10)
    let filename = 'uploads/profile.png'
    if (req.file) {
        filename = req.file.filename
    }

    const newuser = new User({ firstname, lastname, Email, password: hashedPassword, role, avatar: filename })




    const token = await generateToken({ email: newuser.Email, id: newuser._id, role: newuser.role })

    newuser.token = token


    await newuser.save()

    res.status(201).json({
        status: httpstatus.SUCCESS, data: {
            user: {
                firstname: newuser.firstname,
                lastname: newuser.lastname,
                Email: newuser.Email,
                token: newuser.token,
                role: newuser.role,
                avatar: newuser.avatar
            }
        }
    })

})


const login = asyncWrapper(async (req, res, next) => {


    const errors = validationResult(req)
    if (!errors.isEmpty()) {

        const error = appError.Create(errors.array(), httpstatus.FAIL, 400)
        return next(error)
    }


    const { Email, password } = req.body


    const emailvalid = validator.isEmail(Email)
    if (!emailvalid) {
        const error = appError.Create("invalid Email", httpstatus.FAIL, 401)
        return next(error)
    }

    const user = await User.findOne({ Email: Email })
    if (!user) {

        const error = appError.Create("user not found", httpstatus.FAIL, 401)
        return next(error)
    }
    const checkPassword = await bcrypt.compare(password, user.password)

    if (!checkPassword) {
        const error = appError.Create("wrong password", httpstatus.FAIL, 401)
        return next(error)
    }
    const token = await generateToken({ email: user.Email, id: user._id, role: user.role })

    user.token = token

    res.status(200).json({ status: httpstatus.SUCCESS, data: { token } })

})




// const Updateuser = asyncWrapper(async (req, res, next) => {})







module.exports = {
    SignUp, getusers, login
}