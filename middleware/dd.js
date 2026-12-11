const util = require("node:util");

function escapeHtml(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

module.exports = (req, res, next) => {
  res.dd = (...data) => {
    const out = data
      .map((d) => util.inspect(d, { depth: null, colors: false }))
      .join("\n\n");
    res
      .status(200)
      .type("html")
      .send(
        `<pre style="font:14px monospace;padding:16px">${escapeHtml(out)}</pre>`,
      );
  };
  next();
};
