const http = require("http");

http.createServer((req, res) => {
  if (req.method === "GET") {
    res.end("GET request received");
  } else if (req.method === "POST") {
    res.end("POST request received");
  } else {
    res.end("Other request");
  }
}).listen(3000, () => console.log("Test server running..."));
