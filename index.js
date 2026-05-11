const express = require('express');
const mongoose = require('mongoose')
const usersRouter = require('./routes/users')
const postRouter = require('./routes/posts')
const commentsRouter = require('./routes/comments')
const httpstatus = require('./utils/httpstatus');
const path = require('path')

const cors = require('cors');


require('dotenv').config()



const app = express();

app.use(express.json())
app.use(cors())

app.use('/uploads', express.static(path.join(__dirname, 'uploads')))
app.use((req, res, next) => {
    console.log(req.method, req.url)
    next()
})








mongoose.connect(process.env.MONGODB_URL).then(() => {
    console.log('mongodp server started')

}
)





app.use("/api/Blog", usersRouter)
app.use("/api/Blog", postRouter)
app.use("/api/Blog", commentsRouter)


app.all("*path", (req, res, next) => {

    res.status(500).json({ status: httpstatus.ERROR, message: "this resource is not available" })

})


app.use((error, req, res, next) => {


    res.status(error.code || 500).json({ status: error.httpstatus || httpstatus.ERROR, message: error.message })


})

app.listen(process.env.PORT, () => {

    console.log(`listening at port ${process.env.PORT} :`)
})