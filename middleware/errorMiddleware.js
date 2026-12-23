const errorMiddleware = (err, req, res, next) => {
    let statusCode = err.statusCode || 500;
    let message = err.message || "Internal Server Error";

    // validation error
    if (err.name === 'ValidationError') {
        statusCode = 400;
        message = Object.values(err.errors).map(error => error.message).join(', ');
    }

    // Invalid MongoDB ID
    if (err.name === 'CastError') {
        statusCode = 400;
        message = "Invalid product ID";
    }

    res.status(statusCode).json({
        success: false,
        message: message,
        data: null
    });
};

module.exports = errorMiddleware