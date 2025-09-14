import express from 'express'

import globalErrorHandler from './middlewares/globalErrorHandler.js';

const app = express();


app.get('/', (req, res) => {
    res.json({ message: 'Hello World!' });
});

// Global error handler
app.use(globalErrorHandler);

export default app;
