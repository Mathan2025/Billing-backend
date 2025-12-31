import express from "express";
import {
  createQuote,
  getQuotes,
  getQuoteById,
  previewQuoteNumber,
  updateQuote,
  delelteQuote
} from "../controllers/quoteController.js";

const router = express.Router();

router.post("/", createQuote);
router.get("/", getQuotes);
router.get("/preview-number", previewQuoteNumber);
router.get("/:id", getQuoteById);
router.put("/:id", updateQuote);
router.delete("/:id", delelteQuote);

export default router;