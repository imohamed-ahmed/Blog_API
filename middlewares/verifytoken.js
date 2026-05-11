const jwt = require('jsonwebtoken');
const appError = require('../utils/appErrors')
const httpstatus = require('../utils/httpstatus')

module.exports = (req, res, next) => {

    const authHeader = req.headers["Authorization"] || req.headers["authorization"]

    if (!authHeader) {
        const error = appError.Create("token required", httpstatus.FAIL, 401)
        return next(error)
    }
    const token = authHeader.split(" ")[1]

    try {
        const decodedToken = jwt.verify(token, process.env.JWT_TOKEN)
        req.currentUser = decodedToken;
        next()
    } catch (err) {
        const error = appError.Create("invalid token", httpstatus.ERROR, 401)
        return next(error)

    }


}






