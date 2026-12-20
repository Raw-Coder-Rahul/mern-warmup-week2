//  Handle unknown routes (404)
const notFound = (req, res, next) => {
    const error = new Error(`Route not found - ${req.originalUrl}`);
    res.status(404);
    next(error);
};

//  Centralized error handler
const errorHandler = (err, req, res, next) => {
    let statusCode = res.statusCode === 200 ? 500 : res.statusCode;
    let message = err.message || "Internal server error";

    //  Mongoose invalid ObjectId
    if (err.name === "CastError" && err.kind === "ObjectId") {
        statusCode = 400;
        message = "Invalid resource ID format";
    }

    //  Duplicate database value
    if (err.code === 11000) {
        statusCode = 409;
        message = "Duplicate field value entered";
    }

    //  Mongoose validation error
    if (err.name === "ValidationError") {
        statusCode = 400;
        message = Object.values(err.errors).map((val) => val.message).join(", ");
    }

    //  Invalid JSON
    if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
        statusCode = 400,
        message = "Invalid JSON request body";
    }

    return res.status(statusCode).json({
        success: false,
        message,
        stack: process.env.NODE_ENV === "production" ? null : err.stack,
    });
};

module.exports = { notFound, errorHandler };

