const http = require("http");
const fs = require("fs");

const server = http.createServer((req, res) => {
    const html = fs.readFileSync("test.html");
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end(html);
});

server.listen(3000, () => {
    console.log("Server running at http://localhost:3000");
});