import invoiceSchema from "../models/invoiceSchema.js";
import { generateNumber } from "../utils/generateNumber.js";

export const previewInvoiceNumber = async (req, res) => {
  try {
    const invoiceNumber = await generateNumber("invoice", false);
    res.json({ invoiceNumber });
  } catch (err) {
    res.status(500).json({ message: "Failed to preview invoice number" });
  }
};


export const createInvoice = async (req, res) => {
  try {
    const invoiceNo = await generateNumber("invoice", true)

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


    const document = await invoiceSchema.create({
      companyName,
      address,
      gstnin,
      invoiceNumber:invoiceNo,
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
    });

    res.status(201).json({
      success: true,
      data: document
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getInvoices = async (req, res) => {
  try {
    const { type } = req.query;

    const filter = type ? { type } : {};

    const invoices = await invoiceSchema.find(filter).sort({ createdAt: -1 });

    res.json({
      success: true,
      count: invoices.length,
      data: invoices
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const getInvoiceById = async (req, res) => {
  try {
    const invoice = await invoiceSchema.findById(req.params.id);

    if (!invoice) {
      return res.status(404).json({ message: "Not found" });
    }

    res.json({
      success: true,
      data: invoice
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

export const updateInvoice = async (req, res) =>{
  try {
    const updatedInovoice = await invoiceSchema.findByIdAndUpdate(
      req.params.id,
      req.body,
      { 
        new:true,
        runValidators: true,
       }
    );

    if (!updatedInovoice) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    res.json(updatedInovoice)
  }catch (err) {
    res.status(500).json({ message: err.message })
  }
}

export const delelteInvoice = async(req, res) =>{
  try {
    await invoiceSchema.findByIdAndDelete(req.params.id);
    res.json({ message: "Invoice deleted successfully!!!"})
  }catch (err) {
    res.status(500).json({ message: err.message})
  }
}
