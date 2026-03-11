const fs = require("fs");
const path = require("path");
const XLSX = require("xlsx");
const csv = require("csv-parser");

function parseCSV(filePath) {

    return new Promise((resolve, reject) => {

        const results = [];

        fs.createReadStream(filePath)
            .pipe(csv())
            .on("data", (data) => results.push(data))
            .on("end", () => resolve(results))
            .on("error", reject);

    });
}

function parseXLSX(filePath) {

    const workbook = XLSX.readFile(filePath);

    const sheet = workbook.Sheets[workbook.SheetNames[0]];

    return XLSX.utils.sheet_to_json(sheet);
}

async function parseFile(filePath) {

    const ext = path.extname(filePath);

    if (ext === ".csv") {
        return await parseCSV(filePath);
    }

    if (ext === ".xlsx") {
        return parseXLSX(filePath);
    }

    throw new Error("Unsupported file format");
}

module.exports = parseFile;