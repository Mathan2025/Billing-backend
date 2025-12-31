import express from "express";
import {
  createInvoice,
  getInvoices,
  getInvoiceById,
  previewInvoiceNumber,
  updateInvoice,
  delelteInvoice
} from "../controllers/invoiceController.js";

const router = express.Router();

router.post("/", createInvoice);
router.get("/", getInvoices);
router.get("/preview-number", previewInvoiceNumber);
router.get("/:id", getInvoiceById);
router.put("/:id", updateInvoice);
router.delete("/:id", delelteInvoice);

export default router;