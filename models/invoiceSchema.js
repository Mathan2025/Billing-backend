import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  description: String,
  width: Number,
  height: Number,
  rate: Number,
  qty: Number,
  price: Number
});

const invoiceSchema = new mongoose.Schema(
  {
    companyName: String,
    address: String,
    gstnin: String,
    invoiceNumber: String,
    date: Date,
    advance:Number,
    gstRate:Number,
    discountRate:Number,
    customerName: String,
    customerMobile: Number,
    tidyName:String,
    tidyMobile:Number,
    items: [itemSchema],
    totalAmount: Number
  },
  { timestamps: true }
);

export default mongoose.model("invoices", invoiceSchema);
