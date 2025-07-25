// const fs = require("fs");
// const path = require("path");

// /**
//  * Converts an SVG file to Base64-encoded string
//  * @param {string} svgFilePath - Path to the SVG file
//  * @returns {string} - Base64-encoded SVG as a data URI
//  */
// function convertSvgToBase64(svgFilePath) {
//     try {
//         const absPath = path.resolve(svgFilePath);
//         const svgContent = fs.readFileSync(absPath, "utf-8");

//         const base64 = Buffer.from(svgContent).toString("base64");
//         const dataUri = `data:image/svg+xml;base64,${base64}`;

//         return dataUri;
//     } catch (err) {
//         console.error("Error reading SVG file:", err.message);
//         return null;
//     }
// }

// // Example usage:
// const base64Svg = convertSvgToBase64("./icon.svg");
// console.log(base64Svg);

const fs = require("fs");
const path = require("path");

/**
 * Converts an SVG file to a Base64-encoded data URI and writes it to a text file.
 * @param {string} svgFilePath - Path to the input SVG file
 * @param {string} outputFilePath - Path to the output .txt file
 */
function convertSvgToBase64AndWrite(svgFilePath, outputFilePath) {
    try {
        const absInputPath = path.resolve(svgFilePath);
        const absOutputPath = path.resolve(outputFilePath);

        const svgContent = fs.readFileSync(absInputPath, "utf-8");
        const base64 = Buffer.from(svgContent).toString("base64");
        const dataUri = `data:image/svg+xml;base64,${base64}`;

        fs.writeFileSync(absOutputPath, dataUri);
        console.log(`✅ Base64 written to ${absOutputPath}`);
    } catch (err) {
        console.error("❌ Error:", err.message);
    }
}

// Example usage:
convertSvgToBase64AndWrite("./icon.svg", "./icon-base64.txt");

