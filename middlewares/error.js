const errorHandler = (err, req, res, next) => {
    const status = err.status || 500;
    const message = err.message || 'Server Error';
    const code = err.code || 'SERVER_ERROR'

    res.status(status).json({code: code, message: message});

    next();
};

export default errorHandler;