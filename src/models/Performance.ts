import mongoose, { Schema, Document } from 'mongoose';

export interface IPerformance extends Document {
  userId: mongoose.Types.ObjectId;
  tasksCompleted: number;
  totalTasksAssigned: number;
  averageCompletionTime: number;
  score: number;
  onTimeCompletion: number;
  updatedAt: Date;
}

const PerformanceSchema = new Schema<IPerformance>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      unique: true,
    },
    tasksCompleted: {
      type: Number,
      default: 0,
    },
    totalTasksAssigned: {
      type: Number,
      default: 0,
    },
    averageCompletionTime: {
      type: Number,
      default: 0,
    },
    score: {
      type: Number,
      default: 0,
    },
    onTimeCompletion: {
      type: Number,
      default: 0,
    },
  },
  { timestamps: true }
);

export default mongoose.models.Performance || mongoose.model<IPerformance>('Performance', PerformanceSchema);
