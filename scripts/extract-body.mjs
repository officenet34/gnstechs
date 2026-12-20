import fs from "node:fs";

const html = fs.readFileSync("index.html", "utf8");
const start = html.toLowerCase().indexOf("<body");
const bodyOpenEnd = html.indexOf(">", start);
const end = html.toLowerCase().lastIndexOf("</body>");
if (start < 0 || bodyOpenEnd < 0 || end < 0) {
  throw new Error("body not found");
}
const body = html.slice(bodyOpenEnd + 1, end);
fs.mkdirSync("content", { recursive: true });
fs.writeFileSync("content/landing-body.html", body);
console.log("ok", Buffer.byteLength(body), "bytes");
