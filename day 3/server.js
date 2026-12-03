import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import 'dotenv/config';

import studentRoute from './studentRoute.js';

const app = express();

const port = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(helmet());

// Home route
app.get('/', (req, res) => {
    res.send('Hello World!');
});

// Student routes
app.use('/students', studentRoute);

// Start server
app.listen(port, (err) => {
    if (err) {
        console.error(`Failed to start server on port ${port}:`, err.message);
        process.exit(1);
    }
    console.log(`Server running on port ${port}`);
});