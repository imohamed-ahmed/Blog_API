const express = require('express');
const controller = require("../controllers/usersControl")
const verifyToken = require('../middlewares/verifytoken');
const allowedTo = require('../middlewares/allowedTo');
const multer = require('multer');
const appErrors = require('../utils/appErrors');
const validationArray = require('../middlewares/validator');

const diskStorage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads')
    },
    filename: function (req, file, cb) {
        const ext = file.mimetype.split('/')[1]
        const fileName = `user_${Date.now()}.${ext}`
        cb(null, fileName)
    }
})

const filefilter = (req, file, cb) => {
    const type = file.mimetype.split('/')[0]
    if (type !== "image") {

        return cb(appErrors.Create('type must be an image', null, 400), false)
    }
    return cb(null, true)
}




const upload = multer({ storage: diskStorage, fileFilter: filefilter })



const router = express.Router()




router.route('/users').get(verifyToken, allowedTo("admin"), controller.getusers)



router.route('/signUp').post(upload.single('avatar'), controller.SignUp)
router.route('/login').post(validationArray, controller.login)




module.exports = router