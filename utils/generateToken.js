const jwt = require('jsonwebtoken');

module.exports = async (payload) => {

    const token = jwt.sign(payload, process.env.JWT_TOKEN, { expiresIn: '10m' })
    return token

}