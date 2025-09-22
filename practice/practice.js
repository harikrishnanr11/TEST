const fs = require("fs");
const path = require("path");

const filePath = path.join(__dirname, "notes.txt");

fs.appendFileSync(filePath, " Keep practicing daily.");
console.log("Text appended to 'notes.txt'.");

const data = fs.readFileSync(filePath, "utf8");
console.log("File content:");
console.log(data);

const absolutePath = path.resolve(filePath);
console.log("Absolute path :", absolutePath);
