const parseFile = require("../services/fileParserService");
const generateSummary = require("../services/geminiService");
const sendEmail = require("../services/emailService");

exports.processSalesData = async (req, res) => {
    try {

        const email = req.body.email;

        if (!req.file) {
            return res.status(400).json({ error: "File is required" });
        }

        const data = await parseFile(req.file.path);

        const summary = await generateSummary(data);

        await sendEmail(email, summary);

        res.json({
            message: "Summary generated and email sent",
            summary
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            error: "Something went wrong"
        });

    }
};