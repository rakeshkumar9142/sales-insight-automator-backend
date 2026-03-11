const axios = require("axios");

async function generateSummary(data) {
  try {

    if (!data || data.length === 0) {
      throw new Error("No sales data received for analysis");
    }

    let totalRevenue = 0;
    const productSales = {};
    const yearlySales = {};

    data.forEach((row) => {

      const revenue = Number(row.ORDERLINESALES) || 0;
      const product = row.PRODUCTLINE || "Unknown";
      const year = row.YEAR_ID || "Unknown";

      totalRevenue += revenue;

      productSales[product] = (productSales[product] || 0) + revenue;
      yearlySales[year] = (yearlySales[year] || 0) + revenue;
    });

    const prompt = `
You are a professional sales analyst.

Analyze the following summarized sales data and produce a concise executive summary.

Total Revenue:
${totalRevenue}

Revenue by Product Line:
${JSON.stringify(productSales, null, 2)}

Revenue by Year:
${JSON.stringify(yearlySales, null, 2)}

Write a short professional summary highlighting:
- overall performance
- strongest product line
- yearly trend
`;

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${process.env.GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [
              {
                text: prompt
              }
            ]
          }
        ]
      }
    );

    const candidates = response?.data?.candidates;

    if (!candidates || candidates.length === 0) {
      throw new Error("Gemini returned no response");
    }

    const summary = candidates[0]?.content?.parts?.[0]?.text;

    return summary || "No summary generated.";

  } catch (error) {

    console.error("Gemini API Error:", error?.response?.data || error.message);
    throw new Error("AI summary generation failed");
  }
}

module.exports = generateSummary;