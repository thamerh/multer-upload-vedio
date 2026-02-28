import express from 'express';
import cors from 'cors';
import videoRoutes from './routes/video.routes.js'
import dotenv from 'dotenv';
// import createAdminIfNotExist from './scripts/createAdmin.js';
import mongoose from 'mongoose';
dotenv.config();
const app = express();
// createAdminIfNotExist();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('MongoDB Connected'))
    .catch(err => console.error(err));
  
// CORS Configuration
const corsOptions = {
    origin: '*', // Allow all origins (not recommended for production)
    methods: ['GET', 'POST', 'PUT', 'DELETE'], // Specify allowed methods
    allowedHeaders: ['Content-Type', 'Authorization'], // Specify allowed headers
};
app.use(cors(corsOptions));

// Routers
app.use("/api/videos", videoRoutes);
app.get('/', (req, res) => {
    res.send('Welcome to the root of the application!');
});
// Static Images Folder
app.use('/Images', express.static('./Images'));

// Port
const PORT = process.env.PORT || 8080;

// Server
app.listen(PORT, () => {
    console.log("Server is running on port");
});