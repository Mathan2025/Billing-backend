import quoteSchema from "../models/quoteSchema.js";
import { generateNumber } from "../utils/generateNumber.js";

export const previewQuoteNumber = async (req, res) => {
  try {
    const quoteNumber = await generateNumber("quote", false);
    res.json({ quoteNumber });
  } catch (err) {
    res.status(500).json({ message: "Failed to preview quote number" });
  }
};


export const createQuote = async (req, res) => {
  try {
    const quoteNo = await generateNumber("quote", true);

    const {
      companyName,
      address,
      gstnin,
      date,
      advance,
      gstRate,
      discountRate,
      customerName,
      customerMobile,
      tidyName,
      tidyMobile,
      items, 
      totalAmount 
    } = req.body;


    const document = await quoteSchema.create({
      companyName,
      address,
      gstnin,
      date,
      quoteNumber:quoteNo,
      advance,
      gstRate,
      discountRate,
      customerName,
      customerMobile,
      tidyName,
      tidyMobile,
      items,
      totalAmount
    });

    res.status(201).json({
      success: true,
      data: document
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getQuotes = async (req, res) => {
  try {
    const { type } = req.query;

    const filter = type ? { type } : {};

    const quotes = await quoteSchema.find(filter).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: quotes.length,
      data: quotes
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getQuoteById = async (req, res) => {
  try {
    const quote = await quoteSchema.findById(req.params.id);

    if (!quote) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json({
      success: true,
      data: quote
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateQuote = async (req, res) =>{
  try {
    const updatedQuote = await quoteSchema.findByIdAndUpdate(
      req.params.id,
      req.body,
      { 
        new:true,
        runValidators:true,
      }
    );

    if (!updateQuote) {
      return res.status(404).json({ message: "Quote not found" });
    }
    res.json(updatedQuote)
  }catch (err) {
    res.status(500).json({ message: err.message })
  }
}

export const delelteQuote = async(req, res) =>{
  try {
    await quoteSchema.findByIdAndDelete(req.params.id);
    res.json({ message: "Invoice deleted successfully!!!"})
  }catch (err) {
    res.status(500).json({ message: err.message})
  }
}
