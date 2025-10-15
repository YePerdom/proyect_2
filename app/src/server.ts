import express from 'express';
import cors from 'cors';
import authRoutes from './routes/auth.routes'
import { swaggerDoc } from './config/swagger';

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/auth', authRoutes);

swaggerDoc(app);


export default app;
