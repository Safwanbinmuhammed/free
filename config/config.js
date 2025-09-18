module.exports = {
    PORT: process.env.PORT || 3000,
    DB_URL: process.env.DB_URL || 'mongodb://localhost:27017/recipe-sharing',
    ENV: process.env.NODE_ENV || 'development',
};