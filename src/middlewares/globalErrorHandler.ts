import express from 'express';
import type { HttpError } from 'http-errors';
import { config } from '../config/config.js';

const globalErrorHandler = (
    error: HttpError, 
    req: express.Request, 
    res: express.Response, 
    _next: express.NextFunction
) => {
    const statusCode = error.statusCode || error.status || 500;
    
    res.status(statusCode).json({
        message: error.message || 'Internal Server Error',
        errorStack: config.env === 'development' ? error.stack : "",
    });
};

export default globalErrorHandler;