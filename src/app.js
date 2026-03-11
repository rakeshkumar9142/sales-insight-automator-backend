const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const rateLimiter = require("./middleware/rateLimiter");

const salesRoutes = require("./routes/salesRoutes");
const swaggerDocs = require("./config/swagger");

const app = express();

app.use(express.json());
app.use(cors());
app.use(helmet());
app.use(rateLimiter);

app.use("/api", salesRoutes);

swaggerDocs(app);

app.get("/health", (req, res) => {
    res.json({ status: "ok" });
});

module.exports = app;