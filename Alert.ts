import mongoose from 'mongoose';

export interface IAlert extends mongoose.Document {
  userId: string;
  symbol: string;
  condition: 'gt' | 'lt';
  price: number;
  active: boolean;
  createdAt: Date;
}

const AlertSchema = new mongoose.Schema<IAlert>({
  userId: { type: String, required: true },
  symbol: { type: String, required: true },
  condition: { type: String, enum: ['gt','lt'], required: true },
  price: { type: Number, required: true },
  active: { type: Boolean, default: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<IAlert>('Alert', AlertSchema);
