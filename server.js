const express = require("express");
const { createProxyMiddleware } = require("http-proxy-middleware");

const app = express();
const TARGET = "https://api.freetheai.xyz";

app.use(
  "/",
  createProxyMiddleware({
    target: TARGET,
    changeOrigin: true,
    onProxyRes: (proxyRes) => {
      proxyRes.headers["Access-Control-Allow-Origin"] = "*";
    },
  })
);

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Proxy rodando na porta ${PORT}`));
