class appError extends Error {
    constructor() {

        super();
    }

    Create(message, httpstatus, code) {

        this.message = message
        this.httpstatus = httpstatus
        this.code = code
        return this;
    }
}


module.exports = new appError()