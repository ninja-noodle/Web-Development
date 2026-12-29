const fs = require("fs");

const content = "Note: This text file was created using Node.js on " + new Date().toLocaleString();

fs.writeFileSync("note.txt", content);

console.log("'note.txt' file was created successfully. Check folder")