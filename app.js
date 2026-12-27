const express = require('express');
const profileRoutes = require('./routes/profileRoutes');
const { errorHandler, notFound } = require('./middleware/errorHandler');

const app = express();
const port = 3000;

app.use((req, res, next) => {
    console.log(req.method, req.originalUrl);
    next();
});

app.use(express.json());

app.use('/api/profiles', profileRoutes);

app.use(notFound);
app.use(errorHandler);

if (require.main === module) {
    app.listen(port, () => {
        console.log(`Server running: http://localhost:${port}`);
    });
}

module.exports = app;
