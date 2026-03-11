const express = require("express");
const router = express.Router();

const upload = require("../middleware/uploadMiddleware");
const { processSalesData } = require("../controllers/salesController");

/**
 * @swagger
 * /api/upload:
 *   post:
 *     summary: Upload sales CSV/XLSX and generate AI summary
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *               email:
 *                 type: string
 *     responses:
 *       200:
 *         description: AI summary generated and email sent
 */
router.post("/upload", upload.single("file"), processSalesData);

module.exports = router;