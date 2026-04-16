const http = require("http");

http
  .createServer((req, res) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    res.writeHead(200, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ ok: true }));
  })
  .listen(4000, "127.0.0.1", () => {
    console.log("✅ Test server listening on http://127.0.0.1:4000");
  });
