const { body } = require('express-validator');



const validationArray = [body("Email").trim().notEmpty().withMessage('this field can not be empty')]




module.exports = validationArray