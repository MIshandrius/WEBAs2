function notFound(req, res, next) {
    next(Object.assign(new Error('Route not found'), { status: 404 }));
}


function errorHandler(err, req, res, next) {
    if (res.headersSent) return next(err);

    if (err.type === 'entity.parse.failed') {
        return res.status(400).json({ error: 'Invalid JSON request body' });
    }

    const status = Number.isInteger(err.status) && err.status >= 400 && err.status < 500
        ? err.status
        : 500;

    if (status === 500) {
        console.error(err);
        return res.status(500).json({ error: 'Internal server error' });
    }

    res.status(status).json({ error: err.message });
}

module.exports = { notFound, errorHandler };
