import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import {connectDB} from "./config/db.js";
import productRoutes from "./routes/routes.js";

dotenv.config();

const app = express();
const FRONTEND_PORT = process.env.FRONT_PORT || 5173;
const IP = "127.0.0.1";
const __dirname = path.resolve();

app.use(cors({origin: `http://${IP}:${FRONTEND_PORT}`}));
app.use(express.json());
app.use('/api/products', productRoutes);

if (process.env.NODE_ENV === 'production') {
    const distPath = path.join(__dirname, 'frontend', 'dist');

    app.use(express.static(distPath));
    app.get('/{*splat}', (req, res) => {
        res.sendFile(path.join(distPath, 'index.html'));
    });
}

(async () => {
    const BACKEND_PORT = process.env.BACKEND_PORT || 5000;

    try {
        await connectDB();
        app.listen(BACKEND_PORT, '0.0.0.0', () => {
            console.log(`Server started on port ${BACKEND_PORT}`);
        });
    } catch (error) {
        console.error(`Failed to start server: ${error}`);
        process.exit(1);
    }
})();
