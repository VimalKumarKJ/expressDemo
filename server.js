import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

import feeds from './routes/feeds.js';
import logger from './middlewares/logger.js';
import errorHandler from './middlewares/error.js';
import { HttpErrors } from './utils/httpErrors.js';

const app = express();

const PORT = process.env.PORT || 8000;

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

//use middleware to create a static server
app.use(express.static(path.join(__dirname, 'public')));

//BODY PARSER MIDDLEWARES
//Middleware to send raw json(POST Requests)
app.use(express.json());
//Middleware to send form data(POST Requests)
app.use(express.urlencoded({extended:false}));
//Consume our logger middleware
app.use(logger);

// app.get('/', (req, res) => {
//     res.sendFile(path.join(__dirname, 'public', 'index.html'));
// })

// app.get('/about', (req, res) => {
//     res.sendFile(path.join(__dirname, 'public', 'about.html'));
// })

//Routes
app.use('/api/feeds', feeds)

//HttpError for routes
app.use((req, res, next) => {
    next(new HttpErrors(404, 'ROUTE_NOT_FOUND', 'Invalid route'));
})

//Error Handler
app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`Server is running on PORT ${PORT}`);
});