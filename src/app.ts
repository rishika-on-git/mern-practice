import express from 'express'

import globalErrorHandler from './middlewares/globalErrorHandler.js';
import userRouter from './users/userRouter.js';

const app = express();


app.get('/', (req, res) => {
    res.json({ message: 'Hello World!' });
});

app.use("/api/users",userRouter);

// Global error handler
app.use(globalErrorHandler);

export default app;
