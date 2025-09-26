import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import { initSocket, io } from './socket';
import alertRoutes from './routes/alerts';
import priceRoutes from './routes/prices';
import { checkAlerts } from './services/alertChecker';
import './cron/refreshPrices';

const app = express();
app.use(cors());
app.use(express.json());

app.use('/alerts', alertRoutes);
app.use('/prices', priceRoutes);

const PORT = 5000;
const MONGO_URI = 'mongodb://localhost:27017/cryptoDB';

mongoose.connect(MONGO_URI)
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.log(err));

const server = app.listen(PORT, () => console.log(`Server running on ${PORT}`));
initSocket(server);

// check alerts every minute
setInterval(checkAlerts, 60000);
