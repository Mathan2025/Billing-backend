import mongoose from "mongoose";

const counterSchema = new mongoose.Schema({
  date: { type: String, required: true },
  type: { type: String, required: true },
  seq: { type: Number, default: 0 }
});

counterSchema.index({ date: 1, type: 1 }, { unique: true });

export default mongoose.model("Counter", counterSchema);