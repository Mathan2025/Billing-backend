import Counter from "../models/counterSchema.js";

export const generateNumber = async (type, increment = false) => {
  const today = new Date();
  const dateKey = today.toISOString().slice(0, 10).replace(/-/g, "");

  let counter;

  if (increment) {
    counter = await Counter.findOneAndUpdate(
      { date: dateKey, type },
      { $inc: { seq: 1 } },
      { new: true, upsert: true }
    );
  } else {
    counter = await Counter.findOne({ date: dateKey, type });
  }

  const seq = counter ? counter.seq + (increment ? 0 : 1) : 1;
  const prefix = type === "invoice" ? "INV" : "QUT";

  return `${prefix}-${dateKey}${String(seq).padStart(3, "0")}`;
};
