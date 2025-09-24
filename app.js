const express = require('express');
const cors = require('cors');

const app = express();
const port = 3000;

// Middleware function
import { authenticateJWT } from './middlewares/auth.middleware.js';


// Controller function
import { sampleGetController } from './controllers/users.controller.js';

// Route
app.get('/api/sample', authenticateJWT, sampleGetController);

// Enable CORS
app.use(cors());

// Default error handler
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ error: 'Internal Server Error' });
});

// Handle 404 for unmatched routes
app.use((req, res) => {
    res.status(404).json({ error: 'Not Found' });
});

// Start server
app.listen(port, () => {
    console.log(`Server running at http://localhost:${port}`);
});