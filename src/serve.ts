const dist = new URL("../dist/", import.meta.url).pathname;
const port = Number(process.env.PORT ?? 8080);

Bun.serve({
  port,
  async fetch(req) {
    const path = new URL(req.url).pathname;
    const file = Bun.file(dist + (path.endsWith("/") ? `${path}index.html` : path).slice(1));
    return (await file.exists()) ? new Response(file) : new Response("Not Found", { status: 404 });
  },
});
console.log(`http://localhost:${port}/`);
